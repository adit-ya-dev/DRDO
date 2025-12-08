// pages/api/pdf/chat.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { geminiEmbed, geminiGenerate } from "../../../lib/geminiClient"; // Assuming this path
import { groqChat } from "../../../lib/groqClient"; // Assuming this path
import { queryIndex } from "../../../lib/pineconeClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    try {
        const { question, topK = 4 } = req.body;
        if (!question) {
            return res.status(400).json({ error: "Question is required" });
        }

        // 1) Embed query
        // Use 'RETRIEVAL_QUERY' task type for optimal RAG query embeddings
        const qEmb = await geminiEmbed(question, 'RETRIEVAL_QUERY'); 

        // 2) Retrieve context from Pinecone (External Vector DB)
        const queryResults = await queryIndex(qEmb, topK);

        const topMatches = queryResults.matches || [];
        
        if (topMatches.length === 0) {
             // It's better to return a successful 200 with an LLM response 
             // rather than a 400 if no context is found, but for debugging, this works.
             // For production, you'd send a generic prompt to the LLM.
             return res.status(200).json({ 
                answer: "I couldn't find any relevant documents in the index to answer that question.",
                sources: []
             });
        }

        // 3) Prepare RAG context and Prompt
        const context = topMatches
            .map((match: any) => 
                // Using chunk_text from Pinecone's metadata
                `Source(File:${match.metadata?.filename}, Similarity:${match.score.toFixed(4)}):\n${match.metadata.chunk_text}` 
            )
            .join("\n\n---\n\n");
            
        const prompt = `You are a helpful assistant. Use ONLY the following context to answer the question. If you cannot find the answer within the context, you must state that you do not know.\n\nCONTEXT:\n${context}\n\nQUESTION: ${question}\n\nANSWER:`;

        // 4) LLM Generation
        try {
            // Attempt with Gemini first
            const answer = await geminiGenerate(prompt, 512);
            
            const sources = topMatches.map((match: any) => ({ 
                id: match.id, 
                score: match.score, 
                filename: match.metadata?.filename 
            }));
            
            return res.status(200).json({ answer, sources, llm: 'Gemini' });
        } catch (gErr) {
            console.warn("Gemini generation failed, falling back to Groq:", gErr);
            
            // Fallback to Groq
            const messages = [
                { role: "system", content: "You are a helpful assistant. Use provided context only." },
                { role: "user", content: prompt },
            ];
            const groqAnswer = await groqChat(messages, 512);
            const sources = topMatches.map((match: any) => ({ id: match.id, score: match.score, filename: match.metadata?.filename }));
            
            return res.status(200).json({ answer: groqAnswer, sources, llm: 'Groq (Fallback)' });
        }
    } catch (err: any) {
        console.error("/api/pdf/chat general error:", err);
        return res.status(500).json({ error: `Chat query failed: ${err.message}` });
    }
}