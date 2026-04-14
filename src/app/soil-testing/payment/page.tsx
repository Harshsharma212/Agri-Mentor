'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CreditCard, Landmark, Wallet } from 'lucide-react';
import { useState } from 'react';

const totalAmount = 999;

export default function SoilTestPaymentPage() {
    const [paymentMethod, setPaymentMethod] = useState('payNow');

  return (
    <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-headline font-bold">Complete Your Booking</h1>
            <p className="text-lg text-muted-foreground mt-2">Finalize your payment to schedule the soil test.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Total Amount Payable</CardTitle>
                <CardDescription className="text-4xl font-bold text-primary">₹{totalAmount.toLocaleString()}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <RadioGroup defaultValue="payNow" onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 p-4 border rounded-md">
                        <RadioGroupItem value="payNow" id="payNow" />
                        <Label htmlFor="payNow" className="text-lg font-medium">Pay Now</Label>
                    </div>
                    {paymentMethod === 'payNow' && (
                        <div className="pl-6 pt-2 space-y-4">
                            <div className="p-3 rounded-md border flex items-center gap-3">
                                <CreditCard />
                                <span>Credit / Debit Card</span>
                            </div>
                            <div className="p-3 rounded-md border flex items-center gap-3">
                                <Wallet />
                                <span>UPI</span>
                            </div>
                            <div className="p-3 rounded-md border flex items-center gap-3">
                                <Landmark />
                                <span>Net Banking</span>
                            </div>
                        </div>
                    )}
                    <div className="flex items-center space-x-2 p-4 border rounded-md">
                       <RadioGroupItem value="payOnVisit" id="payOnVisit" />
                       <Label htmlFor="payOnVisit" className="text-lg font-medium">Pay on Visit</Label>
                    </div>
                </RadioGroup>
            </CardContent>
            <CardFooter className="flex justify-end p-6">
                <Button size="lg" asChild>
                    <Link href="/soil-testing/success">Confirm Payment</Link>
                </Button>
            </CardFooter>
        </Card>
    </div>
  );
}
