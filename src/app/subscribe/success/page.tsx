import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle, Bot, LayoutDashboard, Sprout } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SuccessPage() {
    const mentorImage = PlaceHolderImages.find(img => img.id === 'mentor-1');
  return (
    <div className="max-w-2xl mx-auto text-center">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Your Farming Journey Has Started 🌱</h1>
        <p className="text-lg text-muted-foreground mt-2 mb-8">Congratulations! Your plan is confirmed. Here's what's next.</p>

        <Card>
            <CardHeader>
                <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent className="text-left space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-lg border bg-card">
                     <div className="p-3 rounded-full bg-primary/10">
                        <Sprout className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <p className="font-semibold">Selected Crop: Wheat</p>
                        <p className="text-sm text-muted-foreground">Materials will be delivered within 3-5 business days.</p>
                    </div>
                </div>

                 <div className="flex items-center gap-4 p-4 rounded-lg border bg-card">
                     <Avatar className="h-16 w-16">
                        {mentorImage && <AvatarImage src={mentorImage.imageUrl} alt="Mentor" data-ai-hint={mentorImage.imageHint} />}
                        <AvatarFallback>DA</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">Mentor Assigned: Dr. Anil Sharma</p>
                        <p className="text-sm text-muted-foreground">Expert in wheat cultivation. Feel free to reach out!</p>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="gap-4">
                <Button size="lg" className="flex-1" asChild>
                    <Link href="/dashboard"><LayoutDashboard className="mr-2"/>Go to Dashboard</Link>
                </Button>
                <Button size="lg" variant="outline" className="flex-1" asChild>
                    <Link href="/dashboard/mentor"><Bot className="mr-2"/>Contact Mentor</Link>
                </Button>
            </CardFooter>
        </Card>
    </div>
  );
}
