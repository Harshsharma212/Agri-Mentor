'use client';
import { Logo } from '@/components/logo';
import { SoilTestStepper } from '@/components/soil-testing/stepper';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

export default function SoilTestingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const showBackButton = pathname !== '/soil-testing';

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-card">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            {showBackButton ? (
              <Button variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft />
              </Button>
            ) : <Link href="/"><Button variant="outline" size="icon"><ArrowLeft /></Button></Link>}
             <Link href="/">
              <Logo />
            </Link>
          </div>
          <div className="hidden md:block">
            <SoilTestStepper />
          </div>
        </div>
      </header>
      <div className="md:hidden border-b p-4 bg-card">
        <SoilTestStepper />
      </div>

      <main className="flex-1 bg-muted/20">
        <div className="container mx-auto px-4 py-8 md:py-16">
          {children}
        </div>
      </main>
    </div>
  );
}
