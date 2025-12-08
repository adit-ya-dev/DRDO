// lib/geminiClient.ts

import { GoogleGenAI } from "@google/genai";

// 1. Initialization Check (Prevents server crash on startup)
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    // This crash is expected if the key is missing; it forces the dev to fix the .env file.
    throw new Error("Initialization Error: GEMINI_API_KEY is missing. Please configure your Google AI API key.");
}

// 2. Initialize the Gemini AI client
const ai = new GoogleGenAI({
    apiKey: GEMINI_API_KEY,
});

/**
 * Generates an embedding for a given text query (768 dimensions for embed-text-004).
 */
export async function geminiEmbed(text: string, taskType: 'RETRIEVAL_DOCUMENT' | 'RETRIEVAL_QUERY' = 'RETRIEVAL_QUERY'): Promise<number[]> {
    const model = process.env.GEMINI_EMBEDDING_MODEL || "text-embedding-004";
    
    // TaskType is essential for RAG performance
    const response = await ai.models.embedContent({
        model: model,
        content: { role: "user", parts: [{ text: text }] },
        config: {
            taskType: taskType,
            title: text.substring(0, 50), 
        }
    });
    
    return response.embedding.values;
}

/**
 * Generates an answer from a prompt.
 */
export async function geminiGenerate(prompt: string, maxOutputTokens: number): Promise<string> {
    const model = process.env.GEMINI_CHAT_MODEL || "gemini-2.5-flash";
    
    const response = await ai.models.generateContent({
        model: model,
        contents: [
            { role: "user", parts: [{ text: prompt }] }
        ],
        config: {
            maxOutputTokens: maxOutputTokens,
        }
    });

    return response.text;
}