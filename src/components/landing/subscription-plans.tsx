import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const plans = [
  {
    title: 'Mentorship Only',
    price: '₹800',
    period: '/crop season',
    features: ['Access to mentor chat/call', 'Daily guidance', 'Weather alerts'],
    isPopular: false,
  },
  {
    title: 'Crop Support Plan',
    price: '₹2000',
    period: '/crop season',
    features: ['All Mentorship features', 'Raw material planning', 'Crop progress tracking', 'Labour assistance'],
    isPopular: true,
  },
  {
    title: 'Complete Farming Package',
    price: '₹4000',
    period: '/crop season',
    features: ['All Crop Support features', 'Discount on raw materials', 'EMI option for purchases', 'Scheduled lot-based delivery'],
    isPopular: false,
  },
];

export function SubscriptionPlans() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Subscription Plans</h2>
          <p className="text-lg text-muted-foreground mt-2">Choose the perfect plan for your farming needs.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <Card key={plan.title} className={`flex flex-col ${plan.isPopular ? 'border-primary ring-2 ring-primary shadow-xl' : 'shadow-md'}`}>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{plan.title}</CardTitle>
                <CardDescription>
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.isPopular ? 'default' : 'outline'} asChild>
                  <Link href="/signup">Choose Plan</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
