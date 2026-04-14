'use server';
/**
 * @fileOverview An AI agent that provides personalized crop recommendations based on various agricultural parameters.
 *
 * - aiCropRecommendation - A function that handles the crop recommendation process.
 * - AiCropRecommendationInput - The input type for the aiCropRecommendation function.
 * - AiCropRecommendationOutput - The return type for the aiCropRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiCropRecommendationInputSchema = z.object({
  soilPH: z.number().describe('The pH level of the soil.'),
  nitrogen: z.number().describe('The nitrogen content in the soil (ppm).'),
  phosphorus: z.number().describe('The phosphorus content in the soil (ppm).'),
  potassium: z.number().describe('The potassium content in the soil (ppm).'),
  moisture: z.number().describe('The moisture level in the soil (percentage).'),
  fertilityScore: z.number().describe('Overall soil fertility score (0-100).'),
  weatherCondition: z.string().describe('Current weather condition (e.g., sunny, rainy, cloudy).'),
  temperature: z.number().describe('Current temperature in Celsius.'),
  precipitation: z.number().describe('Expected precipitation in mm.'),
  season: z.string().describe('Current agricultural season (e.g., spring, summer, monsoon, autumn, winter).'),
  waterAvailability: z.string().describe('Current water availability (e.g., good, moderate, poor).'),
  landSizeAcres: z.number().describe('The size of the land in acres.'),
  location: z.string().describe('The geographical location or village name.'),
  previousCrop: z.string().optional().describe('The crop that was harvested previously from the same land.'),
});
export type AiCropRecommendationInput = z.infer<typeof AiCropRecommendationInputSchema>;

const CropRecommendationSchema = z.object({
  cropName: z.string().describe('The name of the recommended crop.'),
  suitabilityPercentage: z.number().min(0).max(100).describe('The suitability of the crop for the given conditions (0-100%).'),
  expectedProfitINR: z.number().describe('Estimated profit in INR for cultivating this crop.'),
  estimatedInvestmentINR: z.number().describe('Estimated investment in INR required for this crop.'),
  estimatedDurationDays: z.number().describe('Estimated duration from sowing to harvest in days.'),
});

const AiCropRecommendationOutputSchema = z.object({
  recommendations: z.array(CropRecommendationSchema).length(3).describe('An array of 3 personalized crop recommendations.'),
});
export type AiCropRecommendationOutput = z.infer<typeof AiCropRecommendationOutputSchema>;

export async function aiCropRecommendation(input: AiCropRecommendationInput): Promise<AiCropRecommendationOutput> {
  return aiCropRecommendationFlow(input);
}

const aiCropRecommendationPrompt = ai.definePrompt({
  name: 'aiCropRecommendationPrompt',
  input: { schema: AiCropRecommendationInputSchema },
  output: { schema: AiCropRecommendationOutputSchema },
  prompt: `You are an expert agricultural advisor for farmers in {{location}}.
Your task is to recommend 3 suitable crops based on the provided environmental and land data. For each recommendation, provide an estimated suitability percentage, expected profit in INR, estimated investment in INR, and estimated duration. Consider the previous crop for crop rotation benefits.

### Farmer Data:
- Soil pH: {{{soilPH}}}
- Soil Nitrogen (ppm): {{{nitrogen}}}
- Soil Phosphorus (ppm): {{{phosphorus}}}
- Soil Potassium (ppm): {{{potassium}}}
- Soil Moisture (%): {{{moisture}}}
- Soil Fertility Score (0-100): {{{fertilityScore}}}
- Weather Condition: {{{weatherCondition}}}
- Temperature (Celsius): {{{temperature}}}
- Expected Precipitation (mm): {{{precipitation}}}
- Season: {{{season}}}
- Water Availability: {{{waterAvailability}}}
- Land Size (acres): {{{landSizeAcres}}}
{{#if previousCrop}}- Previous Crop: {{{previousCrop}}}{{/if}}

Based on this information, provide exactly 3 distinct crop recommendations. Do not recommend crops that are clearly unsuitable for the given conditions. Focus on common crops like Wheat, Rice, Sugarcane, Cotton, Tomato, but feel free to suggest others if highly suitable.

`,
});

const aiCropRecommendationFlow = ai.defineFlow(
  {
    name: 'aiCropRecommendationFlow',
    inputSchema: AiCropRecommendationInputSchema,
    outputSchema: AiCropRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await aiCropRecommendationPrompt(input);
    return output!;
  },
);
