'use server';
/**
 * @fileOverview A Genkit flow for generating realistic student testimonials for NCTE.
 *
 * - generateTestimonial - A function that handles the testimonial generation process.
 * - GenerateTestimonialInput - The input type for the generateTestimonial function.
 * - GenerateTestimonialOutput - The return type for the generateTestimonial function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTestimonialInputSchema = z.object({
  courseName: z.string().describe('The name of the course the student enrolled in.'),
  highlightedBenefit: z
    .string()
    .describe(
      'A specific benefit of NCTE to highlight in the testimonial (e.g., affordable fees, experienced faculty, practical training, career guidance).'
    ),
  studentBackground: z
    .string()
    .optional()
    .describe('Optional: A brief description of the student background to make the testimonial more specific (e.g., "a job seeker looking to upskill", "a 12th pass student").')
});
export type GenerateTestimonialInput = z.infer<typeof GenerateTestimonialInputSchema>;

const GenerateTestimonialOutputSchema = z.object({
  studentName: z.string().describe('A realistic and common Indian student name.'),
  testimonialText: z
    .string()
    .describe('The generated testimonial text, natural and compelling, highlighting the specified course and benefit.'),
  courseEnrolled: z.string().describe('The course name as provided in the input.'),
  rating: z
    .number()
    .min(4)
    .max(5)
    .describe('A star rating given by the student (between 4 and 5).')
});
export type GenerateTestimonialOutput = z.infer<typeof GenerateTestimonialOutputSchema>;

export async function generateTestimonial(
  input: GenerateTestimonialInput
): Promise<GenerateTestimonialOutput> {
  return testimonialGeneratorFlow(input);
}

const testimonialPrompt = ai.definePrompt({
  name: 'testimonialPrompt',
  input: {schema: GenerateTestimonialInputSchema},
  output: {schema: GenerateTestimonialOutputSchema},
  prompt: `You are an AI assistant tasked with generating realistic and compelling student testimonials for North Computer Training & Education (NCTE) in Delhi.
The testimonials should be positive, authentic, and highlight specific benefits.

Generate a testimonial for a student who took the "{{{courseName}}}" course.
The testimonial MUST strongly emphasize the benefit of "{{{highlightedBenefit}}}".
{{#if studentBackground}}
Consider the student's background: "{{{studentBackground}}}".
{{/if}}

The testimonial should sound natural and convincing, as if written by a real student.
Make sure the student name is a common Indian name.
Provide a star rating between 4 and 5.

Output the testimonial in a JSON object conforming to the output schema.`
});

const testimonialGeneratorFlow = ai.defineFlow(
  {
    name: 'testimonialGeneratorFlow',
    inputSchema: GenerateTestimonialInputSchema,
    outputSchema: GenerateTestimonialOutputSchema
  },
  async input => {
    const {output} = await testimonialPrompt(input);
    if (!output) {
      throw new Error('Failed to generate testimonial.');
    }
    return output;
  }
);
