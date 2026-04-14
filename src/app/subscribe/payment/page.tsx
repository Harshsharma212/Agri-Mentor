'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const totalAmount = 48500; // From previous step + plan cost

export default function PaymentPage() {
    const [paymentType, setPaymentType] = useState('full');
    const [emiPlan, setEmiPlan] = useState('3');

  return (
    <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-headline font-bold">Choose Payment Option</h1>
            <p className="text-lg text-muted-foreground mt-2">Complete your subscription by choosing a payment plan.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Total Amount Payable</CardTitle>
                <CardDescription className="text-4xl font-bold text-primary">₹{totalAmount.toLocaleString()}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <RadioGroup defaultValue="full" onValueChange={setPaymentType}>
                    <div className="flex items-center space-x-2 p-4 border rounded-md">
                        <RadioGroupItem value="full" id="full" />
                        <Label htmlFor="full" className="text-lg font-medium">Pay Full Amount</Label>
                    </div>
                    <div className="space-y-4 p-4 border rounded-md">
                        <div className="flex items-center space-x-2">
                           <RadioGroupItem value="emi" id="emi" />
                           <Label htmlFor="emi" className="text-lg font-medium">Pay via EMI</Label>
                        </div>
                        {paymentType === 'emi' && (
                             <RadioGroup defaultValue="3" className="pl-6 pt-2 space-y-2" onValueChange={setEmiPlan}>
                                <Label className="font-semibold text-sm text-muted-foreground">Select EMI Plan</Label>
                                <div className={cn("p-3 rounded-md border", emiPlan === '3' && 'border-primary bg-primary/5')}>
                                    <div className="flex items-center space-x-3">
                                       <RadioGroupItem value="3" id="emi3" />
                                       <Label htmlFor="emi3" className="flex justify-between w-full items-center">
                                           <span>3-Month Plan</span>
                                           <span className="font-bold text-primary">₹{(totalAmount / 3).toFixed(2)} / month</span>
                                       </Label>
                                    </div>
                                </div>
                                <div className={cn("p-3 rounded-md border", emiPlan === '6' && 'border-primary bg-primary/5')}>
                                    <div className="flex items-center space-x-3">
                                       <RadioGroupItem value="6" id="emi6" />
                                       <Label htmlFor="emi6" className="flex justify-between w-full items-center">
                                           <span>6-Month Plan</span>
                                           <span className="font-bold text-primary">₹{(totalAmount / 6).toFixed(2)} / month</span>
                                       </Label>
                                    </div>
                                </div>
                            </RadioGroup>
                        )}
                    </div>
                </RadioGroup>
            </CardContent>
            <CardFooter className="flex justify-end p-6">
                <Button size="lg" asChild>
                    <Link href="/subscribe/success">Confirm Subscription</Link>
                </Button>
            </CardFooter>
        </Card>
    </div>
  );
}
