'use client';
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Search, Star, Briefcase, CalendarIcon, Send } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";


const labourersData = [
  {
    id: 1,
    name: 'Gopal Verma',
    location: 'Near Pune',
    skills: ['Sowing', 'Weeding', 'Harvesting'],
    rate: 1200,
    availability: 'Available',
    imageId: 'labourer-1',
    rating: 4.8,
    experience: 5
  },
  {
    id: 2,
    name: 'Meena Kumari',
    location: 'Lonavala',
    skills: ['Pesticide Spraying', 'Irrigation'],
    rate: 960,
    availability: 'Available',
    imageId: 'labourer-2',
    rating: 4.5,
    experience: 3
  },
  {
    id: 3,
    name: 'Suresh Rao',
    location: 'Satara',
    skills: ['Tractor Driving', 'Ploughing'],
    rate: 2000,
    availability: 'Unavailable',
    imageId: 'labourer-3',
    rating: 4.9,
    experience: 10
  },
  {
    id: 4,
    name: 'Kavita Bai',
    location: 'Shirur',
    skills: ['Weeding', 'Harvesting'],
    rate: 1120,
    availability: 'Available',
    imageId: 'labourer-4',
    rating: 4.6,
    experience: 4
  },
  {
    id: 5,
    name: 'Rajesh Patel',
    location: 'Near Pune',
    skills: ['Sowing', 'Irrigation', 'Harvesting'],
    rate: 1440,
    availability: 'Available',
    imageId: 'labourer-5',
    rating: 4.7,
    experience: 7
  },
  {
    id: 6,
    name: 'Sunita Singh',
    location: 'Lonavala',
    skills: ['Weeding', 'Pesticide Spraying'],
    rate: 1040,
    availability: 'Unavailable',
    imageId: 'labourer-6',
    rating: 4.4,
    experience: 2
  },
  {
    id: 7,
    name: 'Anil Kumar',
    location: 'Baramati',
    skills: ['General Work', 'Irrigation'],
    rate: 800,
    availability: 'Available',
    imageId: 'labourer-7',
    rating: 4.2,
    experience: 1
  },
  {
    id: 8,
    name: 'Priya Pawar',
    location: 'Near Pune',
    skills: ['Sowing', 'Weeding'],
    rate: 1000,
    availability: 'Available',
    imageId: 'labourer-8',
    rating: 4.9,
    experience: 6
  }
];

type Labourer = typeof labourersData[0];

const hireFormSchema = z.object({
  workType: z.string({ required_error: "Please select a work type." }),
  startDate: z.date({ required_error: "Please select a start date." }),
  durationDays: z.coerce.number().min(1, "Duration must be at least 1 day."),
  numWorkers: z.coerce.number().min(1, "At least 1 worker is required."),
  workDescription: z.string().optional(),
});

type HireFormValues = z.infer<typeof hireFormSchema>;


function RatingStars({ rating }: { rating: number }) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return (
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} className="w-4 h-4 fill-accent text-accent" />)}
            {halfStar && <Star key="half" className="w-4 h-4 fill-accent text-accent" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0% 100%)' }} />}
            {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} className="w-4 h-4 fill-muted text-muted-foreground" />)}
        </div>
    )
}

function HireLabourDialog({ open, onOpenChange, labourer }: { open: boolean, onOpenChange: (open: boolean) => void, labourer: Labourer | null }) {
    const { toast } = useToast();
    const [isCalendarOpen, setCalendarOpen] = useState(false);
    const form = useForm<HireFormValues>({
        resolver: zodResolver(hireFormSchema),
        defaultValues: {
            numWorkers: 1,
            durationDays: 1,
        },
    });

    if (!labourer) return null;

    const onSubmit = (data: HireFormValues) => {
        console.log("Hire Request:", { labourerId: labourer.id, ...data });
        toast({
            title: "Request Sent!",
            description: `Your hiring request for ${labourer.name} has been sent.`,
        });
        onOpenChange(false);
        form.reset();
    };
    
    const duration = form.watch('durationDays') || 1;
    const numWorkers = form.watch('numWorkers') || 1;
    const estimatedCost = labourer.rate * duration * numWorkers;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                    <DialogTitle className="font-headline text-2xl">Hire {labourer.name}</DialogTitle>
                    <DialogDescription>
                        Fill in the details for your work requirement. Rate: ₹{labourer.rate}/day.
                    </DialogDescription>
                </DialogHeader>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField control={form.control} name="workType" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Work Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select type of work" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Sowing">Sowing</SelectItem>
                                        <SelectItem value="Weeding">Weeding</SelectItem>
                                        <SelectItem value="Harvesting">Harvesting</SelectItem>
                                        <SelectItem value="Irrigation">Irrigation</SelectItem>
                                        <SelectItem value="Ploughing">Ploughing</SelectItem>
                                        <SelectItem value="Pesticide Spraying">Pesticide Spraying</SelectItem>
                                        <SelectItem value="Tractor Driving">Tractor Driving</SelectItem>
                                        <SelectItem value="General Work">General Work</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="numWorkers" render={({ field }) => (
                                <FormItem><FormLabel>Number of Workers</FormLabel><FormControl><Input type="number" min={1} {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={form.control} name="durationDays" render={({ field }) => (
                                <FormItem><FormLabel>Duration (in days)</FormLabel><FormControl><Input type="number" min={1} {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </div>
                        
                        <FormField control={form.control} name="startDate" render={({ field }) => (
                            <FormItem className="flex flex-col"><FormLabel>Start Date</FormLabel>
                                <Popover open={isCalendarOpen} onOpenChange={setCalendarOpen}>
                                    <PopoverTrigger asChild><FormControl>
                                        <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                    </FormControl></PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                          mode="single"
                                          selected={field.value}
                                          onSelect={(date) => {
                                            field.onChange(date)
                                            setCalendarOpen(false)
                                          }}
                                          disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                                          initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                            </FormItem>
                        )} />

                         <FormField control={form.control} name="workDescription" render={({ field }) => (
                            <FormItem><FormLabel>Work Description (Optional)</FormLabel><FormControl><Textarea placeholder="Any specific instructions..." {...field} /></FormControl><FormMessage /></FormItem>
                         )} />
                        
                        <DialogFooter className="!mt-8 flex-col sm:flex-row gap-2">
                             <div className="text-left">
                                <p className="text-sm text-muted-foreground">Estimated Cost</p>
                                <p className="text-xl font-bold">₹{estimatedCost.toLocaleString()}</p>
                            </div>
                            <Button type="submit" size="lg">
                               <Send className="mr-2"/> Send Hire Request
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

export default function LabourMarketplace() {
    const [selectedLabourer, setSelectedLabourer] = useState<Labourer | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleHireClick = (labourer: Labourer) => {
        setSelectedLabourer(labourer);
        setIsDialogOpen(true);
    }

  return (
    <div className="space-y-6">
      <HireLabourDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} labourer={selectedLabourer} />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-headline">Labour Marketplace</h1>
          <p className="text-muted-foreground">Find and hire skilled labourers for your farm.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button asChild>
                <Link href="/signup?role=Labourer">
                    <PlusCircle />
                    Register as Labourer
                </Link>
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Find Labourers</CardTitle>
            <CardDescription>Filter by skill, location, or wage to find the right person for the job.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search by name..." className="pl-8" />
                </div>
                 <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Filter by skill" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="sowing">Sowing</SelectItem>
                        <SelectItem value="weeding">Weeding</SelectItem>
                        <SelectItem value="harvesting">Harvesting</SelectItem>
                        <SelectItem value="irrigation">Irrigation</SelectItem>
                        <SelectItem value="ploughing">Ploughing</SelectItem>
                        <SelectItem value="pesticide">Pesticide Spraying</SelectItem>
                        <SelectItem value="tractor-driving">Tractor Driving</SelectItem>
                    </SelectContent>
                </Select>
                 <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Filter by location" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="pune">Near Pune</SelectItem>
                        <SelectItem value="lonavala">Lonavala</SelectItem>
                        <SelectItem value="satara">Satara</SelectItem>
                        <SelectItem value="shirur">Shirur</SelectItem>
                        <SelectItem value="baramati">Baramati</SelectItem>
                    </SelectContent>
                </Select>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Filter by wage" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="<1000">Under ₹1000/day</SelectItem>
                        <SelectItem value="1000-1500">₹1000 - ₹1500/day</SelectItem>
                        <SelectItem value=">1500">Over ₹1500/day</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {labourersData.map((labourer) => {
          const image = PlaceHolderImages.find((img) => img.id === labourer.imageId);
          return (
            <Card key={labourer.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-16 w-16 border">
                        {image && <AvatarImage src={image.imageUrl} alt={labourer.name} data-ai-hint={image.imageHint} />}
                        <AvatarFallback>{labourer.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <CardTitle className="font-headline text-xl">{labourer.name}</CardTitle>
                        <CardDescription>{labourer.location}</CardDescription>
                        <div className="flex items-center gap-1 mt-1">
                            <RatingStars rating={labourer.rating} />
                            <span className="text-xs text-muted-foreground">({labourer.rating})</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Briefcase />
                            <span>Experience</span>
                        </div>
                        <span className="font-semibold">{labourer.experience} years</span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Badge variant={labourer.availability === 'Available' ? 'secondary' : 'outline'}
                                className={cn('py-1 px-3',labourer.availability === 'Available' && 'bg-accent/20 text-accent-foreground border-accent/30')}
                            >
                                {labourer.availability}
                            </Badge>
                        </div>
                         <p className="font-semibold text-lg text-primary">₹{labourer.rate} <span className="text-sm font-normal text-muted-foreground">/ day</span></p>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium mb-2 text-muted-foreground">Skills</h4>
                        <div className="flex flex-wrap gap-2">
                        {labourer.skills.map((skill) => (
                            <Badge key={skill} variant="outline">{skill}</Badge>
                        ))}
                        </div>
                    </div>
                
                </CardContent>
                <CardFooter>
                    <Button className="w-full" onClick={() => handleHireClick(labourer)} disabled={labourer.availability === 'Unavailable'}>
                        <Send className="mr-2"/> Send Hire Request
                    </Button>
                </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
