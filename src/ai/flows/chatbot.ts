'use server';

/**
 * @fileOverview A chatbot flow that can answer farming-related questions.
 *
 * - chat - A function that takes a chat history and returns a response.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { Message, Part } from '@genkit-ai/googleai';

const HistoryMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.array(z.object({ text: z.string() })),
});

const ChatInputSchema = z.object({
  history: z.array(HistoryMessageSchema),
});

export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  message: z.string(),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    // Genkit's `Message` type is slightly different from what we'll use in the UI,
    // so we need to map it.
    const history = input.history.map((msg) => {
      const parts: Part[] = msg.content.map((c) => ({ text: c.text }));
      return new Message({role: msg.role, content: parts});
    });

    const llm = ai.model('googleai/gemini-2.0-flash');
    const { text } = await llm.chat(history, {
      system: `You are a friendly and helpful farming assistant chatbot for the KisanMitra application. Answer the user's questions about agriculture, crops, government schemes, and best practices. Be concise and easy to understand for a rural audience.`,
    });

    return {
      message: text,
    };
  }
);
