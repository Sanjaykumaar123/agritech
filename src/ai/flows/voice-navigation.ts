'use server';

/**
 * @fileOverview A voice navigation AI agent that translates voice commands into actions.
 *
 * - navigateVoice - A function that handles the voice navigation process.
 * - NavigateVoiceInput - The input type for the navigateVoice function.
 * - NavigateVoiceOutput - The return type for the navigateVoice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NavigateVoiceInputSchema = z.object({
  voiceCommand: z
    .string()
    .describe('The voice command spoken by the user.'),
  currentScreen: z.string().optional().describe('The current screen the user is on.'),
});
export type NavigateVoiceInput = z.infer<typeof NavigateVoiceInputSchema>;

const NavigateVoiceOutputSchema = z.object({
  action: z.string().describe('The action to take based on the voice command.'),
  targetScreen: z.string().optional().describe('The screen to navigate to.'),
  parameters: z.record(z.any()).optional().describe('Any parameters to pass to the target screen.'),
});
export type NavigateVoiceOutput = z.infer<typeof NavigateVoiceOutputSchema>;

export async function navigateVoice(input: NavigateVoiceInput): Promise<NavigateVoiceOutput> {
  return navigateVoiceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'navigateVoicePrompt',
  input: {schema: NavigateVoiceInputSchema},
  output: {schema: NavigateVoiceOutputSchema},
  prompt: `You are a voice assistant helping a farmer navigate a mobile application called KisanMitra.

The farmer is currently on the {{{currentScreen}}} screen (if available).

The farmer said: {{{voiceCommand}}}

Determine the appropriate action to take and the target screen to navigate to, if any.

Examples of actions:
*   "navigate": Navigate to a specific screen.
*   "search": Perform a search.
*   "open": Open a specific item.
*   "help": Provide help information.
*   "back": Go back to the previous screen.

Respond in JSON format.

If the user asks to navigate, fill the targetScreen with the screen to navigate to.  If the user is asking to search, the parameters should include the search query.
`,
});

const navigateVoiceFlow = ai.defineFlow(
  {
    name: 'navigateVoiceFlow',
    inputSchema: NavigateVoiceInputSchema,
    outputSchema: NavigateVoiceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
