import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ramesh Patel',
    location: 'Gujarat',
    quote: 'AgriMentor transformed my farming. The crop recommendations were spot on, and my yield has doubled!',
    imageId: 'testimonial-1',
  },
  {
    name: 'Sita Devi',
    location: 'Punjab',
    quote: 'The mentor support is incredible. I feel so much more confident making decisions on my farm.',
    imageId: 'testimonial-3',
  },
  {
    name: 'Arjun Singh',
    location: 'Uttar Pradesh',
    quote: 'Buying fertilizers on EMI was a game-changer for my finances. This platform truly understands farmers.',
    imageId: 'testimonial-2',
  },
];

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Trusted by Farmers</h2>
          <p className="text-lg text-muted-foreground mt-2">Hear what our users have to say.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find((img) => img.id === testimonial.imageId);
            return (
              <Card key={testimonial.name} className="flex flex-col justify-between shadow-md">
                <CardContent className="pt-6">
                  <Quote className="h-8 w-8 text-primary/50 mb-4" />
                  <p className="text-foreground mb-4 italic">"{testimonial.quote}"</p>
                </CardContent>
                <div className="bg-card p-4 flex items-center gap-4 border-t">
                  <Avatar>
                    {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
