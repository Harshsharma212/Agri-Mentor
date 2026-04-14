import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const plans = [
  {
    title: 'Basic Soil Test',
    price: '₹499',
    description: 'Essential parameters for a quick health check.',
    features: ['pH Level', 'Nitrogen (N)', 'Phosphorus (P)', 'Potassium (K)'],
    isPopular: false,
  },
  {
    title: 'Advanced Soil Analysis',
    price: '₹999',
    description: 'A comprehensive analysis for serious farmers.',
    features: ['All Basic Features', 'Micronutrients (Zn, Fe, Cu, Mn)', 'Organic Carbon', 'Moisture Level'],
    isPopular: true,
  },
  {
    title: 'Premium Smart Analysis',
    price: '₹1499',
    description: 'Complete soil data plus AI-powered insights.',
    features: ['All Advanced Features', 'AI-based Crop Recommendations', 'Personalized Farming Insights', '1-on-1 Expert Consultation'],
    isPopular: false,
  },
];

export default function TestPlanSelectionPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Choose Testing Type</h1>
        <p className="text-lg text-muted-foreground mt-2">Select the analysis that best fits your needs.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => (
          <Card key={plan.title} className={cn('flex flex-col shadow-md', plan.isPopular ? 'border-primary ring-2 ring-primary shadow-xl' : '')}>
             {plan.isPopular && (
                <div className="bg-primary text-primary-foreground text-sm font-bold text-center py-1 rounded-t-lg flex items-center justify-center gap-1">
                    <Star className="h-4 w-4" />
                    RECOMMENDED
                </div>
             )}
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{plan.title}</CardTitle>
              <CardDescription>
                <span className="text-4xl font-bold">{plan.price}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
                <p className="text-sm text-muted-foreground text-center h-10">{plan.description}</p>
              <ul className="space-y-3 pt-4 border-t">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.isPopular ? 'default' : 'outline'} asChild size="lg">
                <Link href="/soil-testing/summary">Select Plan</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
