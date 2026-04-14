import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PlusCircle, MapPin, Store } from "lucide-react";

const shopsData = [
  {
    id: 1,
    name: 'Pune Agro Supplies',
    city: 'Pune',
    products: ['Seeds', 'Fertilizers', 'Pesticides'],
    rating: 4.5,
    imageId: 'shop-1',
  },
  {
    id: 2,
    name: 'Satara Farmers Center',
    city: 'Satara',
    products: ['Pesticides', 'Tools', 'Irrigation Pipes'],
    rating: 4.2,
    imageId: 'shop-2',
  },
  {
    id: 3,
    name: 'Lonavala Agri Mart',
    city: 'Lonavala',
    products: ['Organic Seeds', 'Compost', 'Gardening Tools'],
    rating: 4.8,
    imageId: 'shop-3',
  },
  {
    id: 4,
    name: 'Shirur Krishi Seva Kendra',
    city: 'Shirur',
    products: ['Tractor Parts', 'Fertilizers', 'Seeds'],
    rating: 4.0,
    imageId: 'shop-4',
  },
  {
    id: 5,
    name: 'Baramati Agro Store',
    city: 'Baramati',
    products: ['All farming needs', 'Animal Feed'],
    rating: 4.6,
    imageId: 'shop-5',
  },
    {
    id: 6,
    name: 'KisanConnect Pune',
    city: 'Pune',
    products: ['Modern Tools', 'Drip Irrigation', 'Fertilizers'],
    rating: 4.9,
    imageId: 'shop-6',
  }
];

export default function MarketplacePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-headline">Shop Marketplace</h1>
          <p className="text-muted-foreground">Find trusted agricultural shops near you.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button asChild>
                <Link href="/subscriptions/shop">
                    <PlusCircle className="mr-2"/>
                    Register as Shop
                </Link>
            </Button>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shopsData.map((shop) => {
            const image = PlaceHolderImages.find((img) => img.id === shop.imageId);
            return (
            <Card key={shop.id} className="flex flex-col overflow-hidden">
                {image && (
                    <div className="relative w-full h-48">
                         <Image 
                            src={image.imageUrl}
                            alt={shop.name}
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                         />
                    </div>
                )}
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle className="font-headline text-xl flex items-center gap-2">
                                <Store className="text-primary"/> {shop.name}
                            </CardTitle>
                            <CardDescription className="flex items-center gap-1 mt-1">
                                <MapPin className="h-4 w-4" /> {shop.city}
                            </CardDescription>
                        </div>
                        <Badge variant="secondary" className="text-base">{shop.rating} ★</Badge>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                    <div>
                        <h4 className="text-sm font-medium mb-2 text-muted-foreground">Products</h4>
                        <div className="flex flex-wrap gap-2">
                        {shop.products.map((product) => (
                            <Badge key={product} variant="outline">{product}</Badge>
                        ))}
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" variant="outline">View Products</Button>
                </CardFooter>
            </Card>
        )})}
      </div>
    </div>
  );
}
