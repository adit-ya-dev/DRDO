// lib/pineconeClient.ts
import { Pinecone } from '@pinecone-database/pinecone';

// 1. Initialization Check (Prevents server crash on startup)
const PINECONE_API_KEY = process.env.PINECONE_API_KEY!;
const PINECONE_ENVIRONMENT = process.env.PINECONE_ENVIRONMENT!;
const PINECONE_INDEX_NAME = process.env.PINECONE_INDEX_NAME!;

if (!PINECONE_API_KEY || !PINECONE_ENVIRONMENT || !PINECONE_INDEX_NAME) {
    throw new Error("Initialization Error: One or more Pinecone environment variables (API Key, Environment, Index Name) are missing. Please ensure your Pinecone service is configured.");
}

// 2. Initialize the Pinecone client
const pc = new Pinecone({
    apiKey: PINECONE_API_KEY,
    environment: PINECONE_ENVIRONMENT, // This uses the corrected short string (e.g., 'aped-4627-b74a')
});

// Get a reference to the index
export const index = pc.Index(PINECONE_INDEX_NAME);

/**
 * Inserts vectors (embeddings) into the Pinecone index.
 */
export async function upsertVectors(vectors: any[]) {
    return index.upsert({ vectors });
}

/**
 * Performs a vector search query against the Pinecone index.
 */
export async function queryIndex(queryEmbedding: number[], topK: number) {
    return index.query({
        vector: queryEmbedding,
        topK: topK,
        includeMetadata: true,
    });
}