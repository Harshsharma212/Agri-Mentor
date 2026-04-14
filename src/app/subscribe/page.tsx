import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, User, Sprout, ShoppingCart, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const plans = [
  {
    title: 'Mentorship Plan',
    icon: <User />,
    price: '₹800',
    period: '/crop season',
    description: 'Best for experienced farmers seeking expert advice.',
    features: ['Daily expert guidance', 'Chat + Call with mentor', 'Weather alerts'],
    isPopular: false,
  },
  {
    title: 'Crop Support Plan',
    icon: <Sprout />,
    price: '₹2000',
    period: '/crop season',
    description: 'Ideal for farmers wanting data-driven planning.',
    features: ['Everything in Mentorship', 'Crop planning based on soil', 'Raw material recommendations', 'Labour assistance'],
    isPopular: false,
  },
  {
    title: 'Complete Farming Package',
    icon: <ShoppingCart />,
    price: '₹4000',
    period: '/crop season',
    description: 'Our all-in-one solution for end-to-end support.',
    features: ['Everything included', 'Discount on materials', 'EMI option', 'Lot-based delivery', 'End-to-end support till harvest'],
    isPopular: true,
  },
];

export default function PlanSelectionPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Choose Your Farming Plan</h1>
        <p className="text-lg text-muted-foreground mt-2">Select a plan that best fits your farming needs.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => (
          <Card key={plan.title} className={cn('flex flex-col', plan.isPopular ? 'border-primary ring-2 ring-primary shadow-xl' : 'shadow-md')}>
             {plan.isPopular && (
                <div className="bg-primary text-primary-foreground text-sm font-bold text-center py-1 rounded-t-lg flex items-center justify-center gap-1">
                    <Star className="h-4 w-4" />
                    RECOMMENDED
                </div>
             )}
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full mb-2">
                    {plan.icon}
                </div>
              <CardTitle className="font-headline text-2xl">{plan.title}</CardTitle>
              <CardDescription>
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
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
                <Link href="/subscribe/land-details">Select Plan</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
