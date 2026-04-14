import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Percent, Clock, BarChart, Sun, Droplets } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const cropRecommendations = [
  {
    name: 'Wheat',
    suitability: 92,
    expectedProfit: '₹45,000',
    duration: '120-130 Days',
    difficulty: 'Medium',
    icon: <Sun className="h-6 w-6 text-yellow-500" />,
  },
  {
    name: 'Sugarcane',
    suitability: 85,
    expectedProfit: '₹80,000',
    duration: '10-12 Months',
    difficulty: 'High',
    icon: <Droplets className="h-6 w-6 text-blue-500" />,
  },
  {
    name: 'Cotton',
    suitability: 82,
    expectedProfit: '₹60,000',
    duration: '150-180 Days',
    difficulty: 'Medium',
    icon: <Sun className="h-6 w-6 text-yellow-500" />,
  },
  {
    name: 'Soybean',
    suitability: 78,
    expectedProfit: '₹35,000',
    duration: '90-100 Days',
    difficulty: 'Low',
    icon: <Droplets className="h-6 w-6 text-blue-500" />,
  }
];

export default function RecommendationsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Best Crops for Your Land</h1>
        <p className="text-lg text-muted-foreground mt-2">Based on your soil data, here are our top recommendations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cropRecommendations.map((crop) => (
          <Card key={crop.name} className="flex flex-col hover:shadow-lg hover:border-primary transition-all">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-2xl">{crop.name}</CardTitle>
                    {crop.icon}
                </div>
              <CardDescription>
                  <Badge variant="secondary">{crop.difficulty} Difficulty</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold">{crop.suitability}%</span>
                <span className="text-muted-foreground">Suitability</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Profit</span>
                  <span className="font-medium">{crop.expectedProfit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{crop.duration}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link href="/subscribe/summary">
                    <Check className="mr-2" />
                    Select This Crop
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
