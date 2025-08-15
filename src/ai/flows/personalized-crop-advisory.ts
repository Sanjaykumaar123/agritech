'use server';

/**
 * @fileOverview Personalized crop advisory flow that provides recommendations based on location, weather, and crop type.
 *
 * - getCropAdvisory - A function that generates personalized crop recommendations.
 * - CropAdvisoryInput - The input type for the getCropAdvisory function.
 * - CropAdvisoryOutput - The return type for the getCropAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropAdvisoryInputSchema = z.object({
  cropType: z.string().describe('The type of crop the farmer is growing.'),
  location: z.string().describe('The location of the farm.'),
  weather: z.string().describe('The current weather conditions at the farm.'),
});
export type CropAdvisoryInput = z.infer<typeof CropAdvisoryInputSchema>;

const CropAdvisoryOutputSchema = z.object({
  recommendations: z.string().describe('Personalized crop management recommendations based on location, weather, and crop type.'),
});
export type CropAdvisoryOutput = z.infer<typeof CropAdvisoryOutputSchema>;

export async function getCropAdvisory(input: CropAdvisoryInput): Promise<CropAdvisoryOutput> {
  return cropAdvisoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropAdvisoryPrompt',
  input: {schema: CropAdvisoryInputSchema},
  output: {schema: CropAdvisoryOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the farmer's crop type, location, and the current weather conditions, provide personalized recommendations for crop management.

Crop Type: {{{cropType}}}
Location: {{{location}}}
Weather: {{{weather}}}

Recommendations:`,  
});

const cropAdvisoryFlow = ai.defineFlow(
  {
    name: 'cropAdvisoryFlow',
    inputSchema: CropAdvisoryInputSchema,
    outputSchema: CropAdvisoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
