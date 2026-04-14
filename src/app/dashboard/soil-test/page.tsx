
'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { aiCropRecommendation, type AiCropRecommendationOutput } from '@/ai/flows/ai-crop-recommendation-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, Beaker, Bot, DollarSign, Leaf, Percent, Pin, Thermometer, Timer, Waves, Wind } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  location: z.string().min(2, { message: 'Location is required.' }),
  landSizeAcres: z.coerce.number().min(0.1, { message: 'Land size must be positive.' }),
  previousCrop: z.string().optional(),
  season: z.string({ required_error: 'Please select a season.' }),
  waterAvailability: z.string({ required_error: 'Please select water availability.' }),
  weatherCondition: z.string().min(2, { message: 'Weather condition is required.' }),
  temperature: z.coerce.number(),
  precipitation: z.coerce.number().min(0),
});

type FormValues = z.infer<typeof formSchema>;

export default function SoilAndCropsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<AiCropRecommendationOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: 'Pune',
      landSizeAcres: 5,
      previousCrop: '',
      season: 'Rabi',
      waterAvailability: 'moderate',
      weatherCondition: 'Sunny',
      temperature: 28,
      precipitation: 5,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    setError(null);
    setRecommendations(null);

    // Add default soil data as soil testing is manual
    const dataForApi = {
      ...data,
      soilPH: 7.0,
      nitrogen: 50,
      phosphorus: 30,
      potassium: 40,
      moisture: 60,
      fertilityScore: 75,
    };

    try {
      const result = await aiCropRecommendation(dataForApi);
      setRecommendations(result);
    } catch (e) {
      console.error(e);
      setError('An error occurred while fetching crop recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setRecommendations(null);
    setError(null);
    form.reset();
  };

  if (loading) {
    return <LoadingState />;
  }

  if (recommendations) {
    return <ResultsDisplay recommendations={recommendations} onReset={resetForm} />;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-0.5">
        <h1 className="text-2xl font-bold tracking-tight font-headline">AI Crop Recommendation</h1>
        <p className="text-muted-foreground">
          Fill in the details about your land and climate to get personalized crop recommendations from our AI advisor.
        </p>
      </div>

      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Farm Data</CardTitle>
              <CardDescription>Provide details about your farm and local climate.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
               <div className="space-y-4">
                 <h3 className="text-lg font-medium font-headline flex items-center gap-2"><Pin className="text-primary" /> Farm Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField control={form.control} name="location" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location / Village</FormLabel>
                        <FormControl><Input placeholder="e.g., Pune" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="landSizeAcres" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Land Size (in Acres)</FormLabel>
                        <FormControl><Input type="number" step="0.1" placeholder="e.g., 5" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="previousCrop" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Previous Crop (Optional)</FormLabel>
                        <FormControl><Input placeholder="e.g., Wheat" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                 </div>
               </div>
              
               <div className="space-y-4">
                 <h3 className="text-lg font-medium font-headline flex items-center gap-2"><Thermometer className="text-primary" /> Climate & Conditions</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <FormField control={form.control} name="season" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Season</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a season" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="Kharif">Kharif (Monsoon)</SelectItem>
                          <SelectItem value="Rabi">Rabi (Winter)</SelectItem>
                          <SelectItem value="Zaid">Zaid (Summer)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="waterAvailability" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Water Availability</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select water level" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="moderate">Moderate</SelectItem>
                          <SelectItem value="poor">Poor</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="weatherCondition" render={({ field }) => ( <FormItem><FormLabel>Current Weather</FormLabel><FormControl><Input placeholder="e.g., Sunny" {...field} /></FormControl><FormMessage /></FormItem> )} />
                  <FormField control={form.control} name="temperature" render={({ field }) => ( <FormItem><FormLabel>Temperature (°C)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
                  <FormField control={form.control} name="precipitation" render={({ field }) => ( <FormItem><FormLabel>Precipitation (mm)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
                 </div>
               </div>

              {error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading} size="lg">
                <Bot className="mr-2" />
                Get AI Recommendations
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="space-y-6">
      <div className="space-y-0.5">
        <h1 className="text-2xl font-bold tracking-tight font-headline">Generating Recommendations...</h1>
        <p className="text-muted-foreground">Our AI advisor is analyzing your data. Please wait a moment.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-1/4" />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-8 w-16" />
              </div>
              <Separator />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ResultsDisplay({ recommendations, onReset }: { recommendations: AiCropRecommendationOutput, onReset: () => void }) {
  const topPick = recommendations.recommendations[0];
  const otherPicks = recommendations.recommendations.slice(1);

  return (
    <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight font-headline">Your Crop Recommendations</h1>
                <p className="text-muted-foreground">Here are the top 3 crops suggested by our AI based on your data.</p>
            </div>
            <Button variant="outline" onClick={onReset}>
                <ArrowLeft className="mr-2"/>
                Start New Test
            </Button>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-lg border-primary ring-2 ring-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardDescription>Top Recommendation</CardDescription>
                    <CardTitle className="text-3xl font-headline text-primary">{topPick.cropName}</CardTitle>
                </div>
                <div className="flex items-center gap-2 text-3xl font-bold text-accent-foreground">
                    <Percent className="h-8 w-8 text-accent" />
                    <span>{topPick.suitabilityPercentage}% <span className="text-lg text-muted-foreground font-normal">Suitability</span></span>
                </div>
            </div>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-6">
            <InfoBox icon={DollarSign} title="Expected Profit" value={`₹${topPick.expectedProfitINR.toLocaleString()}`} description="per acre" />
            <InfoBox icon={Beaker} title="Est. Investment" value={`₹${topPick.estimatedInvestmentINR.toLocaleString()}`} description="per acre" />
            <InfoBox icon={Timer} title="Est. Duration" value={`${topPick.estimatedDurationDays} Days`} description="sowing to harvest" />
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Other Good Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {otherPicks.map(crop => (
                <div key={crop.cropName} className="flex items-center justify-between p-3 rounded-md bg-card border">
                   <div>
                     <p className="font-semibold text-lg">{crop.cropName}</p>
                     <p className="text-sm text-muted-foreground">
                        Profit: <span className="font-medium text-foreground">₹{crop.expectedProfitINR.toLocaleString()}</span>
                     </p>
                   </div>
                   <div className="text-right">
                    <div className="font-bold text-lg text-accent-foreground">{crop.suitabilityPercentage}%</div>
                    <div className="text-xs text-muted-foreground">Suitability</div>
                   </div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}

function InfoBox({ icon: Icon, title, value, description }: { icon: React.ElementType, title: string, value: string, description: string }) {
    return (
        <div className="flex items-center gap-4 p-4 rounded-lg bg-card border">
            <div className="p-3 rounded-full bg-primary/10">
                <Icon className="h-6 w-6 text-primary"/>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="text-xl font-bold text-foreground">{value}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
            </div>
        </div>
    )
}
