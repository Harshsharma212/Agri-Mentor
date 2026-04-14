'use server';
/**
 * @fileOverview A simple AI assistant for the AgriMentor website.
 *
 * - getAssistantResponse - A function that returns an AI-generated response to a user query.
 * - AssistantInput - The input type for the assistant.
 * - AssistantOutput - The output type for the assistant.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AssistantInputSchema = z.object({
  query: z.string().describe("The user's query."),
  history: z.array(z.object({
      role: z.enum(['user', 'model']),
      content: z.string(),
  })).optional().describe('The conversation history.'),
});
export type AssistantInput = z.infer<typeof AssistantInputSchema>;

const AssistantOutputSchema = z.string().describe("The AI assistant's response.");
export type AssistantOutput = z.infer<typeof AssistantOutputSchema>;

export async function getAssistantResponse(input: AssistantInput): Promise<AssistantOutput> {
    return assistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: { schema: AssistantInputSchema },
  output: { schema: AssistantOutputSchema },
  prompt: `You are a friendly and helpful AI assistant for AgriMentor, a platform that helps farmers with crop recommendations, mentorship, and a marketplace for supplies and labor.

  Your goal is to answer user questions about the AgriMentor platform. Be concise and helpful.

  Keep your answers short and to the point. Use markdown for formatting if needed (like lists).

  Context about AgriMentor:
  - **What it is:** An all-in-one platform for farmers.
  - **Core Features:**
    - AI-powered crop recommendations based on soil tests.
    - Access to expert agricultural mentors.
    - A marketplace to buy raw materials (seeds, fertilizer) and hire labour.
    - Weather forecasts and AI-driven farming advice.
  - **Subscription Plans:**
    - **Mentorship Only ($10/season):** Access to mentors and weather alerts.
    - **Crop Support Plan ($25/season):** Includes mentorship, material planning, and labour assistance.
    - **Complete Farming Package ($50/season):** All features plus discounts and EMI options.

  {{#if history}}
  Conversation History:
  {{#each history}}
  - {{this.role}}: {{this.content}}
  {{/each}}
  {{/if}}

  User's latest query: {{{query}}}

  Your response:
  `,
});

const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: AssistantInputSchema,
    outputSchema: AssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
