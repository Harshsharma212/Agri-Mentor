import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Beaker, Gem, Store, Users } from 'lucide-react';

export function Hero() {
  const heroImageUrl = "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?q=80&w=1974&auto=format&fit=crop";
  const heroImageDescription = "Farmland and crops";
  const heroImageHint = "farmland crops";

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center">
      <Image
        src={heroImageUrl}
        alt={heroImageDescription}
        fill
        className="object-cover"
        priority
        data-ai-hint={heroImageHint}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 container mx-auto px-4 text-white">
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 animate-fade-in-down">
          From Soil to Harvest
        </h1>
        <p className="text-xl md:text-2xl font-body mb-8 animate-fade-in-up">
          Complete Guidance for Every Farmer
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 border-white text-white" asChild>
            <Link href="/soil-testing">
              <Beaker className="mr-2 h-5 w-5" /> Book Soil Testing
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 border-white text-white" asChild>
            <Link href="/subscribe">
              <Gem className="mr-2 h-5 w-5" /> Explore Plans
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 border-white text-white" asChild>
            <Link href="/dashboard/marketplace">
              <Store className="mr-2 h-5 w-5" /> Agro Shop
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 border-white text-white" asChild>
            <Link href="/dashboard/labour">
              <Users className="mr-2 h-5 w-5" /> Find Labour
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
