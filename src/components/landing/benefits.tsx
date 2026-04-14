import { BrainCircuit, DollarSign, ShieldCheck, Users } from 'lucide-react';

const benefits = [
  {
    icon: <BrainCircuit className="h-8 w-8" />,
    title: 'AI-Powered Insights',
    description: 'Make data-driven decisions with our smart crop recommendations.',
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: 'Expert Mentorship',
    description: 'Connect with experienced agricultural experts for personalized guidance.',
  },
  {
    icon: <DollarSign className="h-8 w-8" />,
    title: 'Increased Profitability',
    description: 'Optimize your yield and profits with our end-to-end support system.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: 'Trusted Marketplace',
    description: 'Access quality raw materials and reliable labour, all in one place.',
  },
];

export function Benefits() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Why Choose AgriMentor?</h2>
          <p className="text-lg text-muted-foreground mt-2">Unlock your farm's full potential.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="p-4 rounded-full bg-primary text-primary-foreground mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-headline font-semibold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
