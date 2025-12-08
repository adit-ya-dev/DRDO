// ../../lib/groqClient.ts

import Groq from 'groq-sdk';
import { ChatCompletionMessageParam } from 'groq-sdk/resources/chat/completions';

// --- Initialization ---

const GROQ_API_KEY = process.env.GROQ_API_KEY;

if (!GROQ_API_KEY) {
    // This is optional, but helpful for debugging
    console.warn("GROQ_API_KEY is not set. Groq fallback will fail.");
}

// Initialize Groq client
const groq = new Groq({ apiKey: GROQ_API_KEY });

// --- RAG Function ---

/**
 * Generates an answer using the Groq chat API as a fallback.
 */
export async function groqChat(messages: ChatCompletionMessageParam[], maxOutputTokens: number): Promise<string> {
    const model = process.env.GROQ_CHAT_MODEL || "llama-3.1-8b-instant";
    
    // Call the Groq chat completions API
    const chatCompletion = await groq.chat.completions.create({
        messages: messages,
        model: model,
        temperature: 0, // Keep temperature low for RAG accuracy
        max_tokens: maxOutputTokens,
    });

    return chatCompletion.choices[0]?.message?.content || "No answer returned by Groq fallback.";
}