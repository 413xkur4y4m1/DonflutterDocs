// src/ai/flows/generate-library-usage-reports.ts
'use server';
/**
 * @fileOverview Generates summary reports on library usage.
 *
 * - generateLibraryUsageReport - A function that generates a summary report on library usage.
 * - GenerateLibraryUsageReportInput - The input type for the generateLibraryUsageReport function.
 * - GenerateLibraryUsageReportOutput - The return type for the generateLibraryUsageReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLibraryUsageReportInputSchema = z.object({
  reportType: z.enum(['daily', 'weekly', 'monthly']).describe('The type of report to generate.'),
  startDate: z.string().describe('The start date for the report (YYYY-MM-DD).'),
  endDate: z.string().describe('The end date for the report (YYYY-MM-DD).'),
});
export type GenerateLibraryUsageReportInput = z.infer<typeof GenerateLibraryUsageReportInputSchema>;

const GenerateLibraryUsageReportOutputSchema = z.object({
  report: z.string().describe('The generated library usage report.'),
});
export type GenerateLibraryUsageReportOutput = z.infer<typeof GenerateLibraryUsageReportOutputSchema>;

export async function generateLibraryUsageReport(input: GenerateLibraryUsageReportInput): Promise<GenerateLibraryUsageReportOutput> {
  return generateLibraryUsageReportFlow(input);
}

const generateLibraryUsageReportPrompt = ai.definePrompt({
  name: 'generateLibraryUsageReportPrompt',
  input: {schema: GenerateLibraryUsageReportInputSchema},
  output: {schema: GenerateLibraryUsageReportOutputSchema},
  prompt: `You are a helpful assistant that generates summary reports on library usage.

  Generate a {{reportType}} report based on the following dates:
  Start Date: {{startDate}}
  End Date: {{endDate}}

  Include the following information in the report:
  - Total number of loans
  - Number of loans by material type
  - Number of active users
  - Number of new users
  - Most popular materials
  - Least popular materials

  Format the report in a human readable format.
`,
});

const generateLibraryUsageReportFlow = ai.defineFlow(
  {
    name: 'generateLibraryUsageReportFlow',
    inputSchema: GenerateLibraryUsageReportInputSchema,
    outputSchema: GenerateLibraryUsageReportOutputSchema,
  },
  async input => {
    const {output} = await generateLibraryUsageReportPrompt(input);
    return output!;
  }
);
