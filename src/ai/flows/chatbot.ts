'use server';

/**
 * @fileOverview A chatbot flow that can answer farming-related questions and use tools.
 *
 * - chat - A function that takes a chat history and returns a response.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { Message } from '@genkit-ai/googleai';
import { getMarketData } from './get-market-data';
import { getCropAdvisory } from './personalized-crop-advisory';
import { diagnoseCropDisease } from './diagnose-crop-disease';

const HistoryMessageSchema = z.object({
  role: z.enum(['user', 'model', 'tool']),
  content: z.array(
    z.object({
      text: z.string().optional(),
      toolRequest: z
        .object({
          name: z.string(),
          input: z.any(),
        })
        .optional(),
      toolResponse: z
        .object({
          name: z.string(),
          output: z.any(),
        })
        .optional(),
    })
  ),
});

const ChatInputSchema = z.object({
  history: z.array(HistoryMessageSchema),
});

export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  message: z.any(),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const marketDataTool = ai.defineTool(
  {
    name: 'getMarketData',
    description: 'Get current market prices for various crops in India.',
    inputSchema: z.void(),
    outputSchema: z.any(),
  },
  async () => getMarketData()
);

const cropAdvisoryTool = ai.defineTool(
  {
    name: 'getCropAdvisory',
    description:
      'Provides personalized crop management recommendations based on location, weather, and crop type.',
    inputSchema: z.object({
      cropType: z.string(),
      location: z.string(),
      weather: z.string(),
    }),
    outputSchema: z.any(),
  },
  async (input) => getCropAdvisory(input)
);

const diagnoseTool = ai.defineTool(
  {
    name: 'diagnoseCropDisease',
    description:
      'Diagnoses crop diseases from an image. Requires the user to upload an image on the Disease Diagnosis page. Informs the user that they must upload an image.',
    inputSchema: z.object({}),
    outputSchema: z.any(),
  },
  async () => 'Please go to the Disease Diagnosis page to upload an image.'
);

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    // The history from the UI is already in a format that `llm.chat()` understands.
    // We just need to type it correctly.
    const history: Message[] = input.history.map((msg) => ({
      role: msg.role as 'user' | 'model' | 'tool',
      content: msg.content.map((c) => {
        if (c.toolRequest) {
          return { toolRequest: c.toolRequest };
        }
        if (c.toolResponse) {
          return { toolResponse: c.toolResponse };
        }
        return { text: c.text! };
      }),
    }));

    const llm = ai.model('googleai/gemini-pro');
    const response = await llm.chat(history, {
      tools: [marketDataTool, cropAdvisoryTool, diagnoseTool],
      system: `You are a friendly and helpful farming assistant chatbot for the KisanMitra application.
- Answer the user's questions about agriculture, crops, government schemes, and best practices.
- Be concise and easy to understand for a rural audience.
- You have access to tools to get real-time market data, provide crop advisories, and diagnose diseases.
- When a user asks for information that your tools can provide, use them.
- For disease diagnosis, you cannot accept an image directly. You must instruct the user to go to the "Disease Diagnosis" page to upload their photo.`,
    });

    return {
      message: response.history.at(-1),
    };
  }
);
