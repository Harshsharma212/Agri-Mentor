import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, User, Sprout, ShoppingCart, Percent, Tag, Calendar, Mountain } from 'lucide-react';

// This data would come from the previous steps in a real app
const summaryData = {
  selectedCrop: 'Wheat',
  landSize: '5 Acres',
  planType: 'Complete Farming Package',
  isCompletePlan: true,
  duration: '120 Days',
  features: [
    'Mentorship',
    'Material planning',
    'Weather alerts',
    'Labour access',
  ]
};

export default function SummaryPage() {
  return (
    <div className="max-w-4xl mx-auto">
       <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Your Farming Plan Summary</h1>
        <p className="text-lg text-muted-foreground mt-2">Review your selections before proceeding.</p>
      </div>

      <Card>
        <CardContent className="p-6 grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <CardTitle className="font-headline text-2xl">Your Selections</CardTitle>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground flex items-center gap-2"><Sprout /> Selected Crop</span>
                <span className="font-bold text-lg">{summaryData.selectedCrop}</span>
              </div>
               <div className="flex justify-between items-center">
                <span className="text-muted-foreground flex items-center gap-2"><ShoppingCart /> Plan Type</span>
                <span className="font-bold text-lg">{summaryData.planType}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground flex items-center gap-2"><Mountain /> Land Size</span>
                <span className="font-bold text-lg">{summaryData.landSize}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground flex items-center gap-2"><Calendar /> Est. Duration</span>
                <span className="font-bold text-lg">{summaryData.duration}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 rounded-lg bg-card p-6 border">
            <CardTitle className="font-headline text-2xl">Included Features</CardTitle>
            {summaryData.isCompletePlan && (
                <div className="space-y-2">
                    <Badge variant="secondary" className="gap-1 border-accent/50 bg-accent/10 text-accent-foreground"><Tag className="h-3 w-3" /> Discount on Materials</Badge>
                    <Badge variant="secondary" className="gap-1 ml-2 border-accent/50 bg-accent/10 text-accent-foreground"><Percent className="h-3 w-3" /> EMI Available</Badge>
                </div>
            )}
             <ul className="space-y-3 pt-4">
              {summaryData.features.map((feature) => (
                <li key={feature} className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end p-6">
            <Button size="lg" asChild>
                <Link href="/subscribe/materials">Continue</Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
