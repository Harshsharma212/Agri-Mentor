'use client';
import { Logo } from '@/components/logo';
import { Stepper } from '@/components/subscribe/stepper';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

export default function SubscriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const showBackButton = pathname !== '/subscribe';

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-card">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            {showBackButton ? (
              <Button variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft />
              </Button>
            ) : <div className="w-10 h-10"></div>}
             <Link href="/">
              <Logo />
            </Link>
          </div>
          <div className="hidden md:block">
            <Stepper />
          </div>
        </div>
      </header>
      <div className="md:hidden border-b p-4 bg-card">
        <Stepper />
      </div>

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-16">
          {children}
        </div>
      </main>
    </div>
  );
}
