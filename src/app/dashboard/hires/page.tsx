import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const hireRequests = [
  {
    id: 'HIRE001',
    labourer: { name: 'Gopal Verma', imageId: 'labourer-1' },
    workType: 'Harvesting',
    startDate: '2024-11-10',
    duration: 5,
    cost: 6000,
    status: 'Accepted',
  },
  {
    id: 'HIRE002',
    labourer: { name: 'Kavita Bai', imageId: 'labourer-4' },
    workType: 'Weeding',
    startDate: '2024-11-12',
    duration: 3,
    cost: 3360,
    status: 'Pending',
  },
    {
    id: 'HIRE003',
    labourer: { name: 'Rajesh Patel', imageId: 'labourer-5' },
    workType: 'Sowing',
    startDate: '2024-10-25',
    duration: 2,
    cost: 2880,
    status: 'Completed',
  },
    {
    id: 'HIRE004',
    labourer: { name: 'Anil Kumar', imageId: 'labourer-7' },
    workType: 'Irrigation',
    startDate: '2024-10-20',
    duration: 7,
    cost: 5600,
    status: 'Completed',
  },
];

function getStatusClasses(status: string) {
    switch (status) {
        case 'Accepted': return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
        case 'In Progress': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
        default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
}


export default function MyHiresPage() {
  return (
    <div className="space-y-6">
       <div>
          <h1 className="text-2xl font-bold tracking-tight font-headline">My Hires</h1>
          <p className="text-muted-foreground">Track and manage all your labour hiring requests.</p>
        </div>

        <div className="grid gap-6">
            {hireRequests.map((request) => {
                const labourerImage = PlaceHolderImages.find((img) => img.id === request.labourer.imageId);
                return (
                    <Card key={request.id}>
                        <CardHeader className="flex flex-row items-start justify-between">
                             <div className="flex items-center gap-4">
                                <Avatar className="h-12 w-12 border">
                                    {labourerImage && <AvatarImage src={labourerImage.imageUrl} alt={request.labourer.name} data-ai-hint={labourerImage.imageHint} />}
                                    <AvatarFallback>{request.labourer.name.substring(0, 2)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <CardTitle className="font-headline text-xl">{request.labourer.name}</CardTitle>
                                    <CardDescription>{request.id} &bull; {request.workType}</CardDescription>
                                </div>
                            </div>
                            <div className="text-right space-y-1">
                                <div className="font-bold text-lg">₹{request.cost.toLocaleString()}</div>
                                <Badge className={cn('font-semibold', getStatusClasses(request.status))}>{request.status}</Badge>
                            </div>
                        </CardHeader>
                         <CardContent>
                            <div className="flex justify-between text-sm">
                                <div>
                                    <p className="text-muted-foreground">Start Date</p>
                                    <p className="font-medium">{new Date(request.startDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-muted-foreground">Duration</p>
                                    <p className="font-medium">{request.duration} days</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    </div>
  )
}
