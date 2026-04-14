import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Eye, Rocket, ShieldCheck, Sprout, Store, Users } from 'lucide-react';

const offerings = [
    { icon: <Sprout className="h-8 w-8 text-primary" />, title: 'Soil Testing Support', description: 'Scientific analysis of your soil to make informed decisions.' },
    { icon: <ShieldCheck className="h-8 w-8 text-primary" />, title: 'Crop Recommendation', description: 'AI-powered suggestions for the most profitable crops.' },
    { icon: <Users className="h-8 w-8 text-primary" />, title: 'Expert Mentorship', description: 'Personalized guidance from experienced agronomists.' },
    { icon: <Store className="h-8 w-8 text-primary" />, title: 'Raw Material Marketplace', description: 'Access to quality seeds, fertilizers, and other inputs.' },
    { icon: <Users className="h-8 w-8 text-primary" />, title: 'Labour Hiring', description: 'Find and hire trusted and skilled farm laborers.' }
];

const whyChooseUs = [
    'Easy-to-use platform designed for every farmer',
    'Complete end-to-end farming support from soil to harvest',
    'Affordable and flexible subscription plans',
    'A trusted and transparent ecosystem of farmers, experts, and suppliers'
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">About AgriMentor</h1>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              We are dedicated to revolutionizing agriculture by empowering farmers with technology, knowledge, and a supportive community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
            <div className="space-y-4">
              <div className="inline-block p-3 bg-primary/10 rounded-full">
                <Rocket className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-headline font-bold">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                Our mission is to empower farmers with the right knowledge, resources, and support from soil testing to harvesting. We aim to bridge the gap between traditional farming practices and modern agricultural technology.
              </p>
            </div>
            <div className="space-y-4">
              <div className="inline-block p-3 bg-primary/10 rounded-full">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-headline font-bold">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                To make farming smarter, more profitable, and sustainable for every farmer. We envision a future where technology and data-driven insights lead to a resilient and prosperous agricultural sector.
              </p>
            </div>
          </div>
          
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">What We Offer</h2>
              <p className="text-lg text-muted-foreground mt-2">An integrated platform for all your farming needs.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {offerings.map((item) => (
                <Card key={item.title} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader className="items-center">
                    <div className="p-4 bg-primary/10 rounded-full mb-2">
                        {item.icon}
                    </div>
                    <CardTitle className="font-headline">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
             <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Why Choose Us?</h2>
            </div>
            <div className="max-w-4xl mx-auto space-y-6">
                {whyChooseUs.map((item) => (
                    <div key={item} className="flex items-start gap-4 p-4 rounded-lg border bg-card">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                        <p className="text-lg text-muted-foreground">{item}</p>
                    </div>
                ))}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
