'use client';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, CalendarPlus, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import React from 'react';

function BookTestForm() {
    const [date, setDate] = React.useState<Date>();

    return (
        <div className="space-y-4 pt-4">
            <div className="space-y-2">
                <Label htmlFor="address">Address for Sample Collection</Label>
                <Input id="address" placeholder="Your full address" />
            </div>
            <div className="space-y-2">
                <Label>Preferred Date</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                    </PopoverContent>
                </Popover>
            </div>
             <Button className="w-full" asChild size="lg">
                <Link href="/subscribe/recommendations">Confirm Booking & Continue</Link>
            </Button>
        </div>
    )
}

export default function SoilTestDecisionPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Do You Have Soil Test Data?</h1>
        <p className="text-lg text-muted-foreground mt-2">Accurate soil data is key to great crop recommendations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="items-center text-center">
            <Upload className="h-12 w-12 text-primary mb-2" />
            <CardTitle className="font-headline text-2xl">Upload Existing Report</CardTitle>
            <CardDescription>If you have a recent soil test report, upload it here.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center w-full">
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PDF, PNG, JPG (MAX. 5MB)</p>
                    </div>
                    <input id="dropzone-file" type="file" className="hidden" />
                </label>
                 <Button className="w-full mt-4" asChild size="lg">
                    <Link href="/subscribe/recommendations">Upload & Continue</Link>
                </Button>
            </div> 
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="items-center text-center">
            <CalendarPlus className="h-12 w-12 text-primary mb-2" />
            <CardTitle className="font-headline text-2xl">Book Soil Testing</CardTitle>
            <CardDescription>{"Don't have a report? We'll collect a sample from your farm."}</CardDescription>
          </CardHeader>
          <CardContent>
            <BookTestForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
