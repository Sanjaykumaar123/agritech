import { config } from 'dotenv';
config();

import '@/ai/flows/personalized-crop-advisory.ts';
import '@/ai/flows/diagnose-crop-disease.ts';
import '@/ai/flows/voice-navigation.ts';
import '@/ai/flows/get-market-data.ts';
import '@/ai/flows/chatbot.ts';
import '@/ai/flows/text-to-speech.ts';
