import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { HowItWorks } from '@/components/landing/how-it-works';
import { Benefits } from '@/components/landing/benefits';
import { Testimonials } from '@/components/landing/testimonials';
import { WeatherPreview } from '@/components/landing/weather-preview';
import { Footer } from '@/components/landing/footer';
import { AIAssistant } from '@/components/assistant';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <WeatherPreview />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}
