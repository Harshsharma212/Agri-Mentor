import { Header } from '@/components/landing/header';
import { SubscriptionPlans } from '@/components/landing/subscription-plans';
import { Footer } from '@/components/landing/footer';

export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <SubscriptionPlans />
      </main>
      <Footer />
    </div>
  );
}
