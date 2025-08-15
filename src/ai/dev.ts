import { config } from 'dotenv';
config();

import '@/ai/flows/personalized-crop-advisory.ts';
import '@/ai/flows/diagnose-crop-disease.ts';
import '@/ai/flows/voice-navigation.ts';