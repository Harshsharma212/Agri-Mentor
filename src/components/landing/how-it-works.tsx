import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FlaskConical, Search, ShoppingCart, UserCheck } from 'lucide-react';

const steps = [
  {
    icon: <Search className="h-10 w-10 text-primary" />,
    title: 'Soil Testing',
    description: "Book a soil test to understand your land's health and needs.",
  },
  {
    icon: <FlaskConical className="h-10 w-10 text-primary" />,
    title: 'Get Recommendations',
    description: 'Receive AI-powered crop recommendations tailored to your soil.',
  },
  {
    icon: <UserCheck className="h-10 w-10 text-primary" />,
    title: 'Connect with Mentors',
    description: 'Get expert guidance from soil preparation to harvest.',
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-primary" />,
    title: 'Buy & Sell',
    description: 'Purchase raw materials and hire labour from our marketplace.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">How AgriMentor Works</h2>
          <p className="text-lg text-muted-foreground mt-2">A simple 4-step journey to successful farming.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  {step.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
