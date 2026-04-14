import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Circle, FlaskConical, Pencil, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

const timeline = [
  { name: 'Booking Confirmed', icon: Pencil, status: 'completed' },
  { name: 'Sample Collection Scheduled', icon: Calendar, status: 'completed' },
  { name: 'Sample Collected', icon: Truck, status: 'active' },
  { name: 'Testing in Lab', icon: FlaskConical, status: 'pending' },
  { name: 'Report Ready', icon: FileText, status: 'pending' },
];

function Calendar(props: React.SVGProps<SVGSVGElement>) {
    return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
}
function FileText(props: React.SVGProps<SVGSVGElement>) {
    return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
}


export default function TrackingPage() {
  const activeIndex = timeline.findIndex(item => item.status === 'active');
  return (
    <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-headline font-bold">Track Your Soil Testing</h1>
            <p className="text-lg text-muted-foreground mt-2">Booking ID: BK-ST-84620</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Current Status: Sample Collected</CardTitle>
                <CardDescription>Estimated Report Date: November 2, 2024</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative">
                    {timeline.map((item, index) => (
                        <div key={item.name} className="relative flex items-start pb-8">
                            {index !== timeline.length - 1 && (
                                <div className={cn("absolute left-5 top-5 -ml-px mt-1 w-0.5 h-full", item.status === 'completed' ? 'bg-primary' : 'bg-border')} />
                            )}
                            <div className="flex-shrink-0">
                                <div className={cn("relative flex h-10 w-10 items-center justify-center rounded-full",
                                    item.status === 'completed' ? 'bg-primary text-primary-foreground' :
                                    item.status === 'active' ? 'border-2 border-primary bg-background' :
                                    'border-2 border-border bg-background text-muted-foreground'
                                )}>
                                    {item.status === 'completed' ? <CheckCircle /> : <item.icon />}
                                </div>
                            </div>
                            <div className="ml-4 min-w-0 flex-1">
                                <p className={cn("font-medium", item.status === 'active' && 'text-primary')}>{item.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
