'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { CalendarIcon, ImageUp } from 'lucide-react';
import { format } from 'date-fns';
import React from 'react';

const formSchema = z.object({
  farmerName: z.string().min(2, { message: 'Name is required.' }),
  phoneNumber: z.string().min(10, { message: 'Valid phone number is required.' }),
  landSize: z.coerce.number().min(0.1),
  sizeUnit: z.enum(['acres', 'hectares']),
  locationVillage: z.string().min(2),
  locationDistrict: z.string().min(2),
  locationState: z.string().min(2),
  address: z.string().optional(),
  preferredDate: z.date(),
  timeSlot: z.string(),
  numSamples: z.coerce.number().min(1),
});

type FormValues = z.infer<typeof formSchema>;

export default function BookingFormPage() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      farmerName: '',
      phoneNumber: '',
      landSize: 5,
      sizeUnit: 'acres',
      locationVillage: '',
      locationDistrict: '',
      locationState: '',
      timeSlot: 'morning',
      numSamples: 1,
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    // In a real app, save to context/state and navigate
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl">Schedule Your Soil Test</CardTitle>
          <CardDescription>Fill in your details and we'll schedule a visit from our technician.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                 <h3 className="text-lg font-medium">Personal Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="farmerName" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Farmer Name</FormLabel>
                        <FormControl><Input placeholder="e.g., Ramesh Kumar" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl><Input type="tel" placeholder="e.g., 9876543210" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                 </div>
              </div>

               <div className="space-y-4">
                 <h3 className="text-lg font-medium">Land & Location Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="landSize" render={({ field }) => ( <FormItem><FormLabel>Land Size</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="sizeUnit" render={({ field }) => ( <FormItem><FormLabel>Unit</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="acres">Acres</SelectItem><SelectItem value="hectares">Hectares</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="locationVillage" render={({ field }) => ( <FormItem><FormLabel>Village/Town</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="locationDistrict" render={({ field }) => ( <FormItem><FormLabel>District</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="locationState" render={({ field }) => ( <FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                 </div>
                 <FormField control={form.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Exact Address for Collection (Optional)</FormLabel><FormControl><Input placeholder="H.No, Street, Landmark" {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>

               <div className="space-y-4">
                 <h3 className="text-lg font-medium">Scheduling</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="preferredDate" render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Preferred Date</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                                <FormControl>
                                    <Button variant={"outline"} className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                        {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date() || date < new Date("1900-01-01")} initialFocus />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="timeSlot" render={({ field }) => ( <FormItem><FormLabel>Time Slot</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="morning">Morning (9am - 12pm)</SelectItem><SelectItem value="afternoon">Afternoon (1pm - 4pm)</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                     <FormField control={form.control} name="numSamples" render={({ field }) => ( <FormItem><FormLabel>Number of Samples</FormLabel><FormControl><Input type="number" min={1} {...field} /></FormControl><FormMessage /></FormItem> )} />
                 </div>
              </div>

              <div className="space-y-2">
                <Label>Upload Land Photo (Optional)</Label>
                <div className="flex flex-col items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-muted-foreground">
                            <ImageUp className="w-8 h-8 mb-2" />
                            <p className="mb-2 text-sm"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-xs">PNG, JPG (MAX. 5MB)</p>
                        </div>
                        <input id="dropzone-file" type="file" className="hidden" />
                    </label>
                </div> 
              </div>

               <div className="pt-6 flex justify-end">
                 <Button type="submit" size="lg" asChild>
                    <Link href="/soil-testing/select-plan">Confirm Booking</Link>
                 </Button>
               </div>
            </CardContent>
          </form>
        </Form>
      </Card>
    </div>
  );
}
