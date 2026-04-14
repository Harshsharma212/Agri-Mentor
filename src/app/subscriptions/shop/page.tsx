import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Store } from 'lucide-react';

const shopPlan = {
  title: 'Shop Owner Plan',
  price: '₹199',
  period: '/ month',
  features: [
    'List your shop in our marketplace',
    'Reach thousands of local farmers',
    'Manage your product listings',
    'Receive direct inquiries from customers',
  ],
};

export default function ShopSubscriptionPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center py-16 sm:py-24">
        <div className="container mx-auto px-4 max-w-2xl">
            <Card className="flex flex-col border-primary ring-2 ring-primary shadow-xl">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                    <div className="p-4 rounded-full bg-primary/10">
                        <Store className="h-12 w-12 text-primary" />
                    </div>
                </div>
                <CardTitle className="font-headline text-3xl">{shopPlan.title}</CardTitle>
                <CardDescription>
                  <span className="text-4xl font-bold">{shopPlan.price}</span>
                  <span className="text-muted-foreground">{shopPlan.period}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-center text-muted-foreground mb-6">Get started and connect with farmers in your area.</p>
                <ul className="space-y-4">
                  {shopPlan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg" asChild>
                  <Link href="/signup?role=Shop Owner">Proceed to Register</Link>
                </Button>
              </CardFooter>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
