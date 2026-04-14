"use client";

import { useEffect, useState } from "react";
import type { WeatherFarmingAdviceInput } from "@/ai/flows/ai-weather-farming-advice-flow";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Cloud, CloudRain, Droplets, Sun, Thermometer, Wind } from "lucide-react";
import { Button } from "../ui/button";

function WeatherIcon({ rainChance }: { rainChance: number }) {
  if (rainChance > 60) return <CloudRain className="h-8 w-8 text-blue-400" />;
  if (rainChance > 20) return <Cloud className="h-8 w-8 text-gray-400" />;
  return <Sun className="h-8 w-8 text-yellow-400" />;
}

export function WeatherPreviewClient() {
  const [weatherData, setWeatherData] = useState<WeatherFarmingAdviceInput | null>(null);
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAdvice = async (data: WeatherFarmingAdviceInput) => {
    setLoadingAdvice(true);
    setError(null);
    try {
      // MOCKUP: Using static data to avoid rate-limiting issues during development.
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
      const adviceText = "Consider increasing irrigation due to consistently high temperatures and low rain chances over the next few days. Strong winds expected on Wednesday, secure any loose structures and postpone spraying activities.";
      setAdvice(adviceText);
    } catch (e) {
      console.error(e);
      setError("Could not fetch farming advice. Please try again.");
    } finally {
      setLoadingAdvice(false);
    }
  };
  
  useEffect(() => {
    // Generate weather data on the client side to avoid hydration mismatch
    const generateWeatherData = () => {
      return {
        location: "Pune, India",
        currentWeather: {
          temperature: 29,
          rainChance: 20,
          humidity: 60,
          windSpeed: 12,
        },
        forecast: Array(7).fill(0).map((_, i) => {
          const d = new Date();
          d.setDate(d.getDate() + i);
          return {
            date: d.toISOString().split('T')[0],
            temperatureHigh: 32 + Math.floor(Math.random() * 4) - 2,
            temperatureLow: 21 + Math.floor(Math.random() * 3) - 1,
            rainChance: 15 + Math.floor(Math.random() * 20),
            humidity: 55 + Math.floor(Math.random() * 15),
            windSpeed: 10 + Math.floor(Math.random() * 6),
          };
        }),
      };
    };

    const data = generateWeatherData();
    setWeatherData(data);
    fetchAdvice(data);
  }, []);

  if (!weatherData) {
    return (
        <Card className="shadow-lg overflow-hidden">
        <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center justify-between">
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-6 w-1/4" />
            </CardTitle>
            <CardDescription><Skeleton className="h-5 w-3/4" /></CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {[...Array(4)].map((_,i) => (
                    <div key={i} className="flex flex-col items-center space-y-1">
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <Skeleton className="h-6 w-12" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
                {[...Array(7)].map((_, i) => (
                    <div key={i} className="p-2 rounded-lg bg-background border">
                        <Skeleton className="h-5 w-8 mx-auto" />
                        <Skeleton className="h-8 w-8 rounded-full my-2 mx-auto" />
                        <Skeleton className="h-5 w-6 mx-auto" />
                        <Skeleton className="h-4 w-6 mx-auto mt-1" />
                    </div>
                ))}
            </div>
            <Alert className="bg-primary/5 border-primary/20">
                <AlertTitle className="font-headline flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
                    AI Farming Advice
                </AlertTitle>
                <AlertDescription>
                    <div className="space-y-2 py-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                    </div>
                </AlertDescription>
            </Alert>
        </CardContent>
        </Card>
    );
  }

  return (
    <Card className="shadow-lg overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center justify-between">
          <span>Daily Weather & Farming Tips</span>
          <span className="text-lg font-normal text-muted-foreground">{weatherData.location}</span>
        </CardTitle>
        <CardDescription>7-day forecast and AI-powered advice for your region.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center space-y-1">
                <Thermometer className="h-6 w-6 text-destructive" />
                <span className="font-bold text-xl">{weatherData.currentWeather.temperature}°C</span>
                <span className="text-sm text-muted-foreground">Temperature</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
                <CloudRain className="h-6 w-6 text-blue-500" />
                <span className="font-bold text-xl">{weatherData.currentWeather.rainChance}%</span>
                <span className="text-sm text-muted-foreground">Rain Chance</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
                <Droplets className="h-6 w-6 text-cyan-500" />
                <span className="font-bold text-xl">{weatherData.currentWeather.humidity}%</span>
                <span className="text-sm text-muted-foreground">Humidity</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
                <Wind className="h-6 w-6 text-gray-500" />
                <span className="font-bold text-xl">{weatherData.currentWeather.windSpeed} km/h</span>
                <span className="text-sm text-muted-foreground">Wind Speed</span>
            </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
          {weatherData.forecast.map((day, i) => (
            <div key={day.date} className={`p-2 rounded-lg bg-background border ${i === 0 ? 'ring-2 ring-primary' : ''}`}>
              <p className="font-semibold text-sm">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</p>
              <div className="my-2 flex justify-center">
                <WeatherIcon rainChance={day.rainChance} />
              </div>
              <p className="font-bold text-sm">{day.temperatureHigh}°</p>
              <p className="text-xs text-muted-foreground">{day.temperatureLow}°</p>
            </div>
          ))}
        </div>

        <Alert className="bg-primary/5 border-primary/20">
          <AlertTitle className="font-headline flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
            AI Farming Advice
          </AlertTitle>
          <AlertDescription>
            {loadingAdvice ? (
              <div className="space-y-2 py-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : error ? (
                <div className="text-destructive flex items-center justify-between">
                    {error}
                    <Button variant="ghost" size="sm" onClick={() => weatherData && fetchAdvice(weatherData)}>Retry</Button>
                </div>
            ) : (
              advice
            )}
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
