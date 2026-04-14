import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Leaf, Zap, Beaker } from 'lucide-react';

const benefits = [
  {
    icon: <Leaf className="h-6 w-6 text-green-500" />,
    title: 'Better Crop Selection',
    description: 'Choose crops that are perfectly suited to your soil type.',
  },
  {
    icon: <Zap className="h-6 w-6 text-yellow-500" />,
    title: 'Higher Productivity',
    description: 'Optimize nutrient management to maximize your farm\'s yield.',
  },
  {
    icon: <Beaker className="h-6 w-6 text-blue-500" />,
    title: 'Reduce Fertilizer Cost',
    description: 'Apply the right amount of fertilizers, saving money and the environment.',
  },
  {
    icon: <CheckCircle className="h-6 w-6 text-primary" />,
    title: 'Scientific Farming',
    description: 'Make data-driven decisions for sustainable and profitable farming.',
  },
];

export default function SoilTestingIntroPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
            <Beaker className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Know Your Soil, Grow Better Crops</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Soil testing helps you understand nutrients, pH, and fertility to choose the best crop and increase yield.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Why Test Your Soil?</CardTitle>
          <CardDescription>Unlock your land's true potential with scientific insights.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <div className="p-2 bg-muted rounded-full">{benefit.icon}</div>
                <div>
                  <h3 className="font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Our tests are processed in <span className="font-semibold text-primary">Certified Labs</span> and are <span className="font-semibold text-primary">Trusted by 5,000+ Farmers</span>.</p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <Button size="lg" asChild className="text-lg">
          <Link href="/soil-testing/book">Book Soil Testing</Link>
        </Button>
        <Button size="lg" variant="outline" className="text-lg">
          Learn More
        </Button>
      </div>
    </div>
  );
}
