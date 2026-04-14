import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Calendar, Clock, MapPin, TestTube, Banknote } from 'lucide-react';

const bookingSummary = {
  plan: 'Advanced Soil Analysis',
  cost: '₹999',
  date: 'October 28, 2024',
  time: 'Morning (9am - 12pm)',
  address: '123, Green Valley Farms, Near River Bridge, Manchar, Pune, Maharashtra',
};

export default function BookingSummaryPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Confirm Your Booking</h1>
        <p className="text-lg text-muted-foreground mt-2">Please review your soil testing appointment details.</p>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Booking Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 border rounded-lg space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-2"><TestTube /> Selected Plan</span>
              <span className="font-bold text-lg">{bookingSummary.plan}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-2"><Banknote /> Total Cost</span>
              <span className="font-bold text-lg">{bookingSummary.cost}</span>
            </div>
          </div>
          <div className="p-4 border rounded-lg space-y-4">
             <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-2"><Calendar /> Date</span>
              <span className="font-medium">{bookingSummary.date}</span>
            </div>
             <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-2"><Clock /> Time Slot</span>
              <span className="font-medium">{bookingSummary.time}</span>
            </div>
             <div className="flex items-start gap-2">
              <MapPin className="text-muted-foreground mt-1" />
              <div>
                  <p className="text-muted-foreground">Collection Address</p>
                  <p className="font-medium">{bookingSummary.address}</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row gap-4">
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <Link href="/soil-testing/payment">Pay Later</Link>
            </Button>
            <Button size="lg" asChild className="w-full sm:w-auto flex-1">
                <Link href="/soil-testing/payment">Confirm & Pay</Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
