import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle, LayoutDashboard, Truck } from 'lucide-react';

export default function BookingSuccessPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Soil Testing Scheduled Successfully 🌱</h1>
        <p className="text-lg text-muted-foreground mt-2 mb-8">Your booking is confirmed. Our technician will visit soon.</p>

        <Card>
            <CardHeader>
                <CardTitle>Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="text-left space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Booking ID</span>
                    <span className="font-mono font-semibold">BK-ST-84620</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Scheduled Date</span>
                    <span className="font-semibold">October 28, 2024</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Time Slot</span>
                    <span className="font-semibold">Morning (9am - 12pm)</span>
                </div>
                 <p className="text-sm text-center pt-4 text-muted-foreground">Our technician will contact you 30 minutes before arrival.</p>
            </CardContent>
            <CardFooter className="gap-4">
                <Button size="lg" className="flex-1" asChild>
                    <Link href="/soil-testing/track"><Truck className="mr-2"/>Track Status</Link>
                </Button>
                <Button size="lg" variant="outline" className="flex-1" asChild>
                    <Link href="/dashboard"><LayoutDashboard className="mr-2"/>Go to Dashboard</Link>
                </Button>
            </CardFooter>
        </Card>
    </div>
  );
}
