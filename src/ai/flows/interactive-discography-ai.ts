'use server';
/**
 * @fileOverview An AI agent that answers questions about The Clash's discography.
 *
 * - askDiscographyAI - A function that handles the discography question answering process.
 * - AskDiscographyAIInput - The input type for the askDiscographyAI function.
 * - AskDiscographyAIOutput - The return type for the askDiscographyAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskDiscographyAIInputSchema = z.object({
  question: z.string().describe('The question about The Clash discography.'),
});
export type AskDiscographyAIInput = z.infer<typeof AskDiscographyAIInputSchema>;

const AskDiscographyAIOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about The Clash discography.'),
});
export type AskDiscographyAIOutput = z.infer<typeof AskDiscographyAIOutputSchema>;

export async function askDiscographyAI(input: AskDiscographyAIInput): Promise<AskDiscographyAIOutput> {
  return askDiscographyAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askDiscographyAIPrompt',
  input: {schema: AskDiscographyAIInputSchema},
  output: {schema: AskDiscographyAIOutputSchema},
  prompt: `You are an expert on The Clash's discography. Answer the following question about their albums and songs:

Question: {{{question}}}`,
});

const askDiscographyAIFlow = ai.defineFlow(
  {
    name: 'askDiscographyAIFlow',
    inputSchema: AskDiscographyAIInputSchema,
    outputSchema: AskDiscographyAIOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
