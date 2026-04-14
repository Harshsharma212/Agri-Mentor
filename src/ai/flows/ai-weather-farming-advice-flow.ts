'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing AI-powered farming advice based on weather forecasts.
 *
 * - getWeatherFarmingAdvice - A function that fetches intelligent farming suggestions based on weather data.
 * - WeatherFarmingAdviceInput - The input type for the getWeatherFarmingAdvice function.
 * - WeatherFarmingAdviceOutput - The return type for the getWeatherFarmingAdvice function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WeatherFarmingAdviceInputSchema = z.object({
  location: z.string().describe('The geographical location for the weather forecast.'),
  currentWeather: z.object({
    temperature: z.number().describe('Current temperature in Celsius.'),
    rainChance: z.number().describe('Chance of rain today (0-100%).'),
    humidity: z.number().describe('Current humidity (0-100%).'),
    windSpeed: z.number().describe('Current wind speed in km/h.'),
  }).describe('Current weather conditions.'),
  forecast: z.array(
    z.object({
      date: z.string().describe('Date of the forecast (e.g., YYYY-MM-DD).'),
      temperatureHigh: z.number().describe('High temperature for the day in Celsius.'),
      temperatureLow: z.number().describe('Low temperature for the day in Celsius.'),
      rainChance: z.number().describe('Chance of rain for the day (0-100%).'),
      humidity: z.number().describe('Average humidity for the day (0-100%).'),
      windSpeed: z.number().describe('Average wind speed for the day in km/h.'),
    })
  ).min(7).max(7).describe('7-day weather forecast.'),
});
export type WeatherFarmingAdviceInput = z.infer<typeof WeatherFarmingAdviceInputSchema>;

const WeatherFarmingAdviceOutputSchema = z.string().describe('Intelligent farming suggestions based on the weather forecast.');
export type WeatherFarmingAdviceOutput = z.infer<typeof WeatherFarmingAdviceOutputSchema>;

export async function getWeatherFarmingAdvice(input: WeatherFarmingAdviceInput): Promise<WeatherFarmingAdviceOutput> {
  return aiWeatherFarmingAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'weatherFarmingAdvicePrompt',
  input: { schema: WeatherFarmingAdviceInputSchema },
  output: { schema: WeatherFarmingAdviceOutputSchema },
  prompt: `You are an experienced agricultural expert and a helpful assistant for farmers. Your task is to analyze the provided weather forecast for {{{location}}} and offer intelligent, actionable farming suggestions and alerts.

Consider the current weather and the 7-day forecast to give advice on activities like irrigation, sowing, harvesting, pest control, and general farm management.

Keep your suggestions concise, clear, and directly applicable to farming operations. Provide a single paragraph or a list of bullet points.

---Weather Data---
Location: {{{location}}}

Current Weather:
  Temperature: {{{currentWeather.temperature}}}°C
  Rain Chance: {{{currentWeather.rainChance}}}%
  Humidity: {{{currentWeather.humidity}}}%
  Wind Speed: {{{currentWeather.windSpeed}}} km/h

7-Day Forecast:
{{#each forecast}}
  Date: {{{this.date}}}
    High Temp: {{{this.temperatureHigh}}}°C, Low Temp: {{{this.temperatureLow}}}°C
    Rain Chance: {{{this.rainChance}}}%
    Humidity: {{{this.humidity}}}%
    Wind Speed: {{{this.windSpeed}}} km/h
{{/each}}

---Examples of Advice---
- "Do not irrigate tomorrow because rain is expected."
- "Best day for sowing is after 2 days."
- "Consider increasing irrigation due to consistently high temperatures and low rain chances over the next few days."
- "Strong winds expected on {{forecast.[2].date}}, secure any loose structures and postpone spraying activities."

---Your Farming Advice for {{{location}}}---
`,
});

const aiWeatherFarmingAdviceFlow = ai.defineFlow(
  {
    name: 'aiWeatherFarmingAdviceFlow',
    inputSchema: WeatherFarmingAdviceInputSchema,
    outputSchema: WeatherFarmingAdviceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
