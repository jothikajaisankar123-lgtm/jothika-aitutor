'use server';

/**
 * @fileOverview A flow for generating concept explanations using an AI model.
 *
 * - getConceptExplanation - A function that takes a concept as input and returns an explanation.
 * - GetConceptExplanationInput - The input type for the getConceptExplanation function.
 * - GetConceptExplanationOutput - The return type for the getConceptExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetConceptExplanationInputSchema = z.object({
  concept: z.string().describe('The concept to be explained.'),
});
export type GetConceptExplanationInput = z.infer<typeof GetConceptExplanationInputSchema>;

const GetConceptExplanationOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the concept.'),
});
export type GetConceptExplanationOutput = z.infer<typeof GetConceptExplanationOutputSchema>;

export async function getConceptExplanation(input: GetConceptExplanationInput): Promise<GetConceptExplanationOutput> {
  return getConceptExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getConceptExplanationPrompt',
  input: {schema: GetConceptExplanationInputSchema},
  output: {schema: GetConceptExplanationOutputSchema},
  prompt: `Explain the following concept in a clear and concise manner:

  {{concept}}`,
});

const getConceptExplanationFlow = ai.defineFlow(
  {
    name: 'getConceptExplanationFlow',
    inputSchema: GetConceptExplanationInputSchema,
    outputSchema: GetConceptExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
