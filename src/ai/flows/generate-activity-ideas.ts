'use server';

/**
 * @fileOverview A flow for generating Bible-themed activity ideas for children.
 *
 * - generateActivityIdeas - A function that generates activity ideas based on age group and theme.
 * - GenerateActivityIdeasInput - The input type for the generateActivityIdeas function.
 * - GenerateActivityIdeasOutput - The return type for the generateActivityIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateActivityIdeasInputSchema = z.object({
  ageGroup: z.string().describe('The age group of the children (e.g., 4-6, 7-9, 10-12).'),
  theme: z.string().describe('The theme of the Bible story or lesson (e.g., Noahs Ark, David and Goliath).'),
});
export type GenerateActivityIdeasInput = z.infer<typeof GenerateActivityIdeasInputSchema>;

const GenerateActivityIdeasOutputSchema = z.object({
  activityIdeas: z.string().describe('A list of activity ideas for teaching the Bible story or lesson.'),
});
export type GenerateActivityIdeasOutput = z.infer<typeof GenerateActivityIdeasOutputSchema>;

export async function generateActivityIdeas(
  input: GenerateActivityIdeasInput
): Promise<GenerateActivityIdeasOutput> {
  return generateActivityIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateActivityIdeasPrompt',
  input: {schema: GenerateActivityIdeasInputSchema},
  output: {schema: GenerateActivityIdeasOutputSchema},
  prompt: `You are a creative Bible teacher who provides fun and engaging activity ideas for children.

  Based on the age group and theme provided, suggest a list of activities that can help children learn and understand the Bible story or lesson in a fun and interactive way.

  Age Group: {{{ageGroup}}}
  Theme: {{{theme}}}

  Activity Ideas:
`,
});

const generateActivityIdeasFlow = ai.defineFlow(
  {
    name: 'generateActivityIdeasFlow',
    inputSchema: GenerateActivityIdeasInputSchema,
    outputSchema: GenerateActivityIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
