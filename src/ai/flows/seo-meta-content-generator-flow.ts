'use server';
/**
 * @fileOverview A Genkit flow for generating SEO-optimized meta titles and descriptions.
 *
 * - seoMetaContentGenerator - A function that handles the generation of meta content.
 * - SeoMetaContentGeneratorInput - The input type for the seoMetaContentGenerator function.
 * - SeoMetaContentGeneratorOutput - The return type for the seoMetaContentGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SeoMetaContentGeneratorInputSchema = z.object({
  pageContent: z
    .string()
    .describe('The main content of the web page or blog post.'),
  targetKeywords: z
    .array(z.string())
    .describe('An array of target keywords for SEO optimization.'),
});
export type SeoMetaContentGeneratorInput = z.infer<
  typeof SeoMetaContentGeneratorInputSchema
>;

const SeoMetaContentGeneratorOutputSchema = z.object({
  metaTitle: z.string().describe('The generated SEO-optimized meta title.'),
  metaDescription: z
    .string()
    .describe('The generated SEO-optimized meta description.'),
});
export type SeoMetaContentGeneratorOutput = z.infer<
  typeof SeoMetaContentGeneratorOutputSchema
>;

export async function seoMetaContentGenerator(
  input: SeoMetaContentGeneratorInput
): Promise<SeoMetaContentGeneratorOutput> {
  return seoMetaContentGeneratorFlow(input);
}

const seoMetaContentPrompt = ai.definePrompt({
  name: 'seoMetaContentPrompt',
  input: {schema: SeoMetaContentGeneratorInputSchema},
  output: {schema: SeoMetaContentGeneratorOutputSchema},
  prompt: `You are an expert SEO content creator. Your task is to generate an SEO-optimized meta title and meta description for a given web page or blog post content, incorporating the provided target keywords.

Rules:
- The meta title should be concise and compelling, ideally under 60 characters.
- The meta description should be informative and persuasive, ideally between 120-160 characters.
- Both should naturally include the target keywords to improve search engine ranking and click-through rates.
- Ensure the output is in JSON format matching the output schema.

Page Content:
"""{{{pageContent}}}"""

Target Keywords:
{{{targetKeywords}}}`,
});

const seoMetaContentGeneratorFlow = ai.defineFlow(
  {
    name: 'seoMetaContentGeneratorFlow',
    inputSchema: SeoMetaContentGeneratorInputSchema,
    outputSchema: SeoMetaContentGeneratorOutputSchema,
  },
  async input => {
    const {output} = await seoMetaContentPrompt(input);
    return output!;
  }
);
