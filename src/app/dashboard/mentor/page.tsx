import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Phone, Video, MessageSquare } from "lucide-react";

export default function MyMentorPage() {
    const mentor = {
        name: 'Dr. Anil Sharma',
        title: 'Senior Agronomist',
        experience: '15+ years in wheat and sugarcane cultivation',
        imageId: 'mentor-1',
    };
    const mentorImage = PlaceHolderImages.find(img => img.id === mentor.imageId);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">My Mentor</h1>
        <p className="text-muted-foreground">Your personal guide for this crop season.</p>
      </div>
      
      <Card>
        <CardHeader className="flex flex-col items-center text-center gap-4">
            <Avatar className="h-24 w-24 border-4 border-primary">
                {mentorImage && <AvatarImage src={mentorImage.imageUrl} alt={mentor.name} data-ai-hint={mentorImage.imageHint} />}
                <AvatarFallback>{mentor.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle className="font-headline text-3xl">{mentor.name}</CardTitle>
                <CardDescription className="text-lg text-primary">{mentor.title}</CardDescription>
            </div>
             <p className="text-muted-foreground pt-2 max-w-md">{mentor.experience}</p>
        </CardHeader>
        <CardContent className="flex justify-center gap-4">
            <Button size="lg"><MessageSquare className="mr-2"/> Chat Now</Button>
            <Button size="lg" variant="outline"><Phone className="mr-2"/> Schedule Call</Button>
            <Button size="lg" variant="outline"><Video className="mr-2"/> Schedule Video</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Recent Conversations</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground text-center">No recent conversations. Start a chat with your mentor!</p>
        </CardContent>
      </Card>
    </div>
  );
}
