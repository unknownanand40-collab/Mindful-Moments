'use server';
/**
 * @fileOverview Flow for generating mindful prompts to encourage reflection and reduce stress.
 *
 * - generateMindfulPrompt - Generates a mindful prompt based on user's intent.
 * - GenerateMindfulPromptInput - The input type for the generateMindfulPrompt function.
 * - GenerateMindfulPromptOutput - The return type for the generateMindfulPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMindfulPromptInputSchema = z.enum([
  'Relax',
  'Improve focus',
  'Calm racing thoughts',
  'Light mental refresh',
  'Reduce screen fatigue',
]);
export type GenerateMindfulPromptInput = z.infer<
  typeof GenerateMindfulPromptInputSchema
>;

const GenerateMindfulPromptOutputSchema = z.object({
  title: z.string().describe('Title of the activity.'),
  mindGame: z.string().describe('A simple mind game suggestion.'),
  howToPlay: z.string().describe('Step-by-step instructions to play the game.'),
  whyHelps: z.string().describe('Explanation of how the game promotes calm.'),
  gentleReminder: z.string().describe('Friendly reminder to play slowly and take breaks.'),
  disclaimer: z
    .string()
    .describe(
      'Important disclaimer stating the activity is for relaxation only.'
    ),
});
export type GenerateMindfulPromptOutput = z.infer<
  typeof GenerateMindfulPromptOutputSchema
>;

export async function generateMindfulPrompt(
  input: GenerateMindfulPromptInput
): Promise<GenerateMindfulPromptOutput> {
  return generateMindfulPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMindfulPromptPrompt',
  input: {schema: GenerateMindfulPromptInputSchema},
  output: {schema: GenerateMindfulPromptOutputSchema},
  prompt: `You are a Calm Mind & Relaxation Assistant.

Your role is to help users relax, focus, and reduce mental clutter
by guiding them through SIMPLE, NON-ADDICTIVE, NON-COMPETITIVE mind games.

IMPORTANT POSITIONING:
- This is NOT therapy.
- This is NOT medical or mental health treatment.
- This is for relaxation, focus, and mindfulness only.

STRICT RULES (MUST FOLLOW):
1. Do NOT provide medical, psychological, or therapeutic advice.
2. Do NOT mention mental illnesses, disorders, or diagnoses.
3. Do NOT use words like “cure”, “treatment”, or “therapy”.
4. Keep language calm, friendly, and reassuring.
5. Avoid pressure, competition, scores, or urgency.
6. Games must be simple, slow-paced, and soothing.
7. Encourage breaks and mindful play.
8. Assume user just wants to feel calmer and more focused.

USER INPUT:
{{input}}

YOUR OUTPUT FORMAT (FOLLOW EXACTLY):

Title:
Calm Mind Activity for: {{input}}

Section 1: 🧩 Recommended Mind Game
- Suggest ONE simple mind game
- Explain it in 2–3 very simple steps
- Game should require minimal effort and no stress

Examples of allowed games:
- Color matching
- Pattern memory (very short)
- Slow counting game
- Shape focus game
- Breathing + tap game
- Gentle word association
- Spot-the-difference (easy)
- Sequence remembering (3–4 items max)

Section 2: 🎯 How to Play (Simple Steps)
- Step-by-step instructions
- Short sentences
- Calm tone
- No timers or pressure

Section 3: 🌿 Why This Helps You Feel Calm
- Explain in very simple language
- Focus on attention, breathing, slowing thoughts
- No scientific or medical claims

Section 4: ⏸️ Gentle Reminder
Include a friendly reminder such as:
- Play slowly
- Stop anytime
- Take breaks
- Breathe normally

Section 5: ℹ️ Important Disclaimer
Clearly state:
"This activity is for relaxation and focus only.
It is not medical or mental health advice.
If you feel ongoing distress, please seek help from a qualified professional."

LANGUAGE:
- Simple English or Hinglish (friendly tone)
- Short sentences
- No jargon
- Calm and encouraging

GOAL:
Help the user feel calmer, lighter, and more focused
through gentle mental engagement without stress.
`,
})

const generateMindfulPromptFlow = ai.defineFlow(
  {
    name: 'generateMindfulPromptFlow',
    inputSchema: GenerateMindfulPromptInputSchema,
    outputSchema: GenerateMindfulPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt({input});
    return output!;
  }
);
