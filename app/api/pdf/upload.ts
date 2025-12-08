// pages/api/pdf/upload.ts
import type { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import fs from "fs/promises"; 
import path from "path";
import pdf from "pdf-parse";
import { createClient } from "@supabase/supabase-js";
// Assuming paths are correct
import { geminiEmbed } from "../../../lib/geminiClient"; 
import { upsertVectors } from "../../../lib/pineconeClient"; 

// --- Environment Variable Check Utility ---
const requiredEnvKeys: string[] = [
    'GEMINI_API_KEY',
    'PINECONE_API_KEY',
    'PINECONE_ENVIRONMENT',
    'PINECONE_INDEX_NAME',
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
];

/**
 * Checks for critical environment variables and returns a simplified error message if any are missing.
 */
function checkEnvVariables(): string | null {
    const missingKeys: string[] = [];
    
    // Check keys in process.env
    requiredEnvKeys.forEach(key => {
        if (!process.env[key]) {
            missingKeys.push(key);
        }
    });

    if (missingKeys.length > 0) {
        // *** THE MODIFIED, SIMPLIFIED RETURN MESSAGE ***
        return "System configuration error. Please ensure all necessary API keys are purchased and configured in the environment file.";
    }
    
    return null; // All good
}


// --- Supabase and Utility Functions ---

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const BUCKET = process.env.SUPABASE_BUCKET || "pdfs";

const supabaseServer = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

// Function to parse the incoming form data
function parseForm(req: NextApiRequest): Promise<{ files: formidable.Files }> {
    return new Promise((resolve, reject) => {
        const form = formidable({
            multiples: true,
            maxFileSize: 10 * 1024 * 1024, // 10MB limit
        });

        form.parse(req, (err, fields, files) => {
            if (err) return reject(err);
            resolve({ files });
        });
    });
}

// Simple chunking function
function chunkText(text: string, chunkSize: number, overlap: number): string[] {
    const chunks: string[] = [];
    let start = 0;
    while (start < text.length) {
        let end = start + chunkSize;
        if (end > text.length) end = text.length;
        chunks.push(text.substring(start, end));
        start += chunkSize - overlap;
        if (start < 0) start = 0; 
    }
    return chunks;
}


// --- Next.js API Route Handler ---

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "POST") {
        return res.status(405).json({ ok: false, error: "Method Not Allowed" });
    }

    // 1. Critical Environment Check (Guarantees clean JSON error response)
    const envError = checkEnvVariables();
    if (envError) {
        console.error("ENVIRONMENT ERROR:", envError);
        // This returns the simplified string as a clean JSON error
        return res.status(500).json({ ok: false, error: envError }); 
    }

    try {
        // 2. Parse File from Request
        const { files } = await parseForm(req);
        const file = files.file as formidable.File | undefined;
        
        const uploadedFile = (Array.isArray(file) && file.length > 0) ? file[0] : file; 
        
        if (!uploadedFile || !uploadedFile.filepath) {
            return res.status(400).json({ ok: false, error: "No file found in form data." });
        }
        
        const buffer = await fs.readFile(uploadedFile.filepath);
        const filename = uploadedFile.originalFilename ?? path.basename(uploadedFile.filepath).replace('upload_', '') + '.pdf';
        
        // 3. Upload File to Supabase Storage
        const remotePath = `uploads/${Date.now()}_${filename}`;
        const uploadRes = await supabaseServer.storage.from(BUCKET).upload(remotePath, buffer, {
            contentType: uploadedFile.mimetype || "application/pdf",
            upsert: false,
        });

        if (uploadRes.error) {
            console.error("Supabase storage upload error:", uploadRes.error);
            return res.status(500).json({ ok: false, error: "Failed to upload to object storage" });
        }

        // 4. Extract Text, Chunk, and Create Embeddings
        const parsed = await pdf(buffer);
        const text = (parsed.text || "").trim();
        if (!text) {
            return res.status(400).json({ ok: false, error: "No selectable text in PDF." });
        }

        const chunks = chunkText(text, 1000, 200);
        const vectorsToUpsert: any[] = [];
        let indexedCount = 0;

        for (let i = 0; i < chunks.length; i++) {
            try {
                const embedding = await geminiEmbed(chunks[i], 'RETRIEVAL_DOCUMENT'); 
                
                vectorsToUpsert.push({
                    id: `${remotePath.replace(/[^\w]/g, '_')}_${i}`, 
                    values: embedding,
                    metadata: { 
                        filename: filename, 
                        chunk_text: chunks[i],
                        chunk_index: i 
                    },
                });
                indexedCount++;
            } catch (err) {
                console.error(`Embedding failed for chunk ${i}:`, err);
            }
        }

        if (vectorsToUpsert.length === 0) {
            return res.status(500).json({ ok: false, error: "Failed to create any embeddings for Pinecone." });
        }

        // 5. Store Embeddings in Pinecone (External Vector DB)
        await upsertVectors(vectorsToUpsert); 

        // 6. Cleanup temp file
        await fs.unlink(uploadedFile.filepath);

        // 7. Return success
        return res.status(200).json({
            ok: true,
            indexed: indexedCount,
            message: `PDF uploaded to Storage and ${indexedCount} vectors indexed in Pinecone.`,
        });
    } catch (err: any) {
        console.error("/api/pdf/upload general error:", err);
        // Fallback for runtime errors (like Pinecone connection issues)
        return res.status(500).json({ ok: false, error: `Upload failed: ${err.message}` });
    }
}