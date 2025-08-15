'use server';

import {
  diagnoseCropDisease,
  type DiagnoseCropDiseaseOutput,
} from '@/ai/flows/diagnose-crop-disease';
import {
  getCropAdvisory,
  type CropAdvisoryInput,
  type CropAdvisoryOutput,
} from '@/ai/flows/personalized-crop-advisory';
import {
  navigateVoice,
  type NavigateVoiceInput,
  type NavigateVoiceOutput,
} from '@/ai/flows/voice-navigation';
import { getMarketData, type MarketDataOutput } from '@/ai/flows/get-market-data';
import { chat, type ChatInput, type ChatOutput } from '@/ai/flows/chatbot';
import {
  textToSpeech,
  type TextToSpeechInput,
  type TextToSpeechOutput,
} from '@/ai/flows/text-to-speech';

function fileToGenerativePart(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        return reject('FileReader did not result in a string.');
      }
      resolve(reader.result);
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

export async function diagnoseCropDiseaseAction(
  formData: FormData
): Promise<DiagnoseCropDiseaseOutput | { error: string }> {
  const image = formData.get('image') as File | null;
  if (!image) {
    return { error: 'No image provided.' };
  }

  try {
    const photoDataUri = await fileToGenerativePart(image);
    const result = await diagnoseCropDisease({ photoDataUri });
    return result;
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred.' };
  }
}

export async function getPersonalizedAdvisoryAction(
  input: CropAdvisoryInput
): Promise<CropAdvisoryOutput | { error: string }> {
  try {
    const result = await getCropAdvisory(input);
    return result;
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred.' };
  }
}

export async function getVoiceNavigationAction(
  input: NavigateVoiceInput
): Promise<NavigateVoiceOutput | { error: string }> {
  try {
    const result = await navigateVoice(input);
    return result;
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred.' };
  }
}

export async function getMarketDataAction(): Promise<
  MarketDataOutput | { error: string }
> {
  try {
    const result = await getMarketData();
    return result;
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred.' };
  }
}

export async function chatAction(
  input: ChatInput
): Promise<ChatOutput | { error: string }> {
  try {
    // This is a bit of a hack for the workshop to avoid re-implementing the tool handling on the client.
    // In a real app, the client would orchestrate the tool calls.
    const lastMessage = input.history[input.history.length - 1];
    if (lastMessage.role === 'tool') {
       const toolRequest = input.history[input.history.length - 2]?.content.find(c => c.toolRequest) as any;
       if (toolRequest) {
         const toolName = toolRequest.toolRequest.name;
         const toolInput = toolRequest.toolRequest.input;
         let toolOutput;
         try {
          if (toolName === 'getMarketData') {
            toolOutput = await getMarketData();
          } else if (toolName === 'getCropAdvisory') {
            toolOutput = await getCropAdvisory(toolInput);
          } else if (toolName === 'diagnoseCropDisease') {
             toolOutput = "Please go to the Disease Diagnosis page to upload an image.";
          } else {
            throw new Error(`Unknown tool: ${toolName}`);
          }
           input.history[input.history.length - 1] = {
             role: 'tool',
             content: [{ toolResponse: { name: toolName, output: toolOutput } }],
           };
         } catch(e: any) {
            input.history[input.history.length - 1] = {
             role: 'tool',
             content: [{ toolResponse: { name: toolName, output: { error: e.message } } }],
           };
         }
       }
    }
    const result = await chat(input);
    // Genkit v1 returns the full message history including the response, so we extract it.
    return { message: (result as any).history.at(-1) };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}

export async function textToSpeechAction(
  input: TextToSpeechInput
): Promise<TextToSpeechOutput | { error: string }> {
  try {
    const result = await textToSpeech(input);
    return result;
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred.' };
  }
}
