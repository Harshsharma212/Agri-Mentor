import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, User, MessageSquare } from 'lucide-react';
import { cn } from "@/lib/utils";

const reportData = [
  { name: 'pH Level', value: '6.8', status: 'Optimal', description: 'Slightly acidic, ideal for most crops.' },
  { name: 'Nitrogen (N)', value: '145 kg/ha', status: 'Medium', description: 'Good, but may need supplementing for heavy feeders.' },
  { name: 'Phosphorus (P)', value: '45 kg/ha', status: 'Optimal', description: 'Excellent levels for root development.' },
  { name: 'Potassium (K)', value: '190 kg/ha', status: 'High', description: 'Abundant potassium for overall plant health.' },
  { name: 'Moisture', value: '65%', status: 'Optimal', description: 'Good moisture retention.' },
  { name: 'Fertility Score', value: '82 / 100', status: 'High', description: 'Your soil is highly fertile and productive.' },
];

function getStatusColor(status: string) {
  switch (status) {
    case 'Low': return 'bg-red-500';
    case 'Medium': return 'bg-yellow-500';
    case 'Optimal': return 'bg-green-500';
    case 'High': return 'bg-blue-500';
    default: return 'bg-gray-500';
  }
}

export default function SoilReportPage() {
  return (
    <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-headline font-bold">Your Soil Report is Ready!</h1>
            <p className="text-lg text-muted-foreground mt-2">Here's a detailed analysis of your soil's health.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportData.map(item => (
                <Card key={item.name} className="flex flex-col">
                    <CardHeader>
                        <CardTitle>{item.name}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-center items-center">
                        <div className="text-4xl font-bold">{item.value}</div>
                    </CardContent>
                    <CardFooter>
                        <div className="w-full h-2 rounded-full bg-muted flex items-center">
                            <div className={cn("h-2 rounded-full", getStatusColor(item.status))} style={{width: item.status === 'Low' ? '25%' : item.status === 'Medium' ? '50%' : '100%' }}></div>
                        </div>
                    </CardFooter>
                    <div className="text-center pb-4 font-medium">{item.status}</div>
                </Card>
            ))}
        </div>

        <Card className="mt-12">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">What would you like to do next?</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-1" asChild>
                    <Link href="/dashboard/soil-test">
                        <Sprout className="h-8 w-8 text-primary" />
                        <span className="font-semibold">View Recommended Crops</span>
                        <span className="text-xs font-normal text-muted-foreground">Get AI-based suggestions</span>
                    </Link>
                </Button>
                 <Button variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-1" asChild>
                    <Link href="/subscribe">
                        <User className="h-8 w-8 text-primary" />
                        <span className="font-semibold">Subscribe for Full Guidance</span>
                        <span className="text-xs font-normal text-muted-foreground">Unlock mentorship & more</span>
                    </Link>
                </Button>
                 <Button variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-1" asChild>
                    <Link href="/dashboard/mentor">
                        <MessageSquare className="h-8 w-8 text-primary" />
                        <span className="font-semibold">Talk to an Expert</span>
                        <span className="text-xs font-normal text-muted-foreground">Discuss your report</span>
                    </Link>
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
