import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle, Star } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const ordersData = [
  {
    id: 'ORD004',
    customer: {
      name: 'Viren Rathod',
      avatarId: 'customer-4',
      plan: 'Complete Farming Package'
    },
    date: '5 hours ago',
    items: [
      { name: 'Urea Fertilizer', quantity: 10, price: 300 },
      { name: 'Wheat Seeds', quantity: 20, price: 150 },
      { name: 'Organic Pesticide', quantity: 5, price: 500 },
      { name: 'Gardening Tools Set', quantity: 1, price: 1200 },
    ],
    status: 'New',
  },
  {
    id: 'ORD001',
    customer: {
      name: 'Rohan Sharma',
      avatarId: 'customer-1',
      plan: 'Crop Support Plan'
    },
    date: '2 hours ago',
    items: [
      { name: 'Urea Fertilizer', quantity: 2, price: 300 },
      { name: 'Wheat Seeds', quantity: 5, price: 150 },
    ],
    status: 'New',
  },
  {
    id: 'ORD002',
    customer: {
      name: 'Priya Mehta',
      avatarId: 'customer-2',
      plan: 'Mentorship Only'
    },
    date: '1 day ago',
    items: [
      { name: 'Organic Pesticide', quantity: 1, price: 500 },
    ],
    status: 'New',
  },
  {
    id: 'ORD003',
    customer: {
      name: 'Amit Deshpande',
      avatarId: 'customer-3',
      plan: 'Crop Support Plan'
    },
    date: '3 days ago',
    items: [
      { name: 'Gardening Tools Set', quantity: 1, price: 1200 },
      { name: 'Compost Bag', quantity: 3, price: 200 },
    ],
    status: 'Accepted',
  },
];

const premiumOrders = ordersData.filter(order => order.customer.plan === 'Complete Farming Package');
const regularOrders = ordersData.filter(order => order.customer.plan !== 'Complete Farming Package');


function OrderCard({ order }: { order: (typeof ordersData)[0] }) {
  const customerImage = PlaceHolderImages.find((img) => img.id === order.customer.avatarId);
  const totalValue = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const isPremium = order.customer.plan === 'Complete Farming Package';
  
  return (
    <Card className={cn(isPremium && 'border-accent shadow-lg')}>
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 border">
            {customerImage && <AvatarImage src={customerImage.imageUrl} alt={order.customer.name} data-ai-hint={customerImage.imageHint} />}
            <AvatarFallback>{order.customer.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="font-headline text-xl">{order.customer.name}</CardTitle>
            <CardDescription>{order.id} &bull; {order.date}</CardDescription>
            {order.customer.plan && (
              <Badge 
                variant={isPremium ? 'secondary' : 'outline'}
                className={cn(
                  'mt-2 font-semibold',
                  isPremium && 'bg-accent/10 border-accent/20 text-accent-foreground'
                )}
              >
                {isPremium && <Star className="mr-1.5 h-4 w-4 fill-accent text-accent" />}
                {order.customer.plan}
              </Badge>
            )}
          </div>
        </div>
         <div className="text-right space-y-1">
            <div className="font-bold text-lg">₹{totalValue.toLocaleString()}</div>
            <Badge variant={order.status === 'New' ? 'default' : 'secondary'}>
                {order.status}
            </Badge>
         </div>
      </CardHeader>
      <CardContent>
        <h4 className="font-medium mb-2">Order Items</h4>
        <ul className="space-y-2">
          {order.items.map(item => (
            <li key={item.name} className="flex justify-between items-center text-sm">
              <div>
                <span>{item.name}</span>
                <span className="text-muted-foreground ml-2">(Qty: {item.quantity})</span>
              </div>
              <span className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      {order.status === 'New' && (
        <CardFooter className="gap-2">
          <Button>
            <CheckCircle className="mr-2" /> Accept Order
          </Button>
          <Button variant="outline">Decline</Button>
        </CardFooter>
      )}
    </Card>
  )
}


export default function ShopOrdersPage() {
    const hasOrders = ordersData.length > 0;
    const hasPremiumOrders = premiumOrders.length > 0;
    const hasRegularOrders = regularOrders.length > 0;
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">Incoming Orders</h1>
        <p className="text-muted-foreground">Manage orders placed by customers at your shop.</p>
      </div>

      {hasOrders ? (
        <Tabs defaultValue="premium" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="premium">
              <Star className="mr-2 h-4 w-4" />
              Premium Orders ({premiumOrders.length})
            </TabsTrigger>
            <TabsTrigger value="regular">Regular Orders ({regularOrders.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="premium" className="pt-6">
            {hasPremiumOrders ? (
              <div className="grid gap-6">
                {premiumOrders.map((order) => <OrderCard key={order.id} order={order} />)}
              </div>
            ) : (
              <Card>
                <CardContent className="p-10 text-center">
                  <p className="text-muted-foreground">No new premium orders.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          <TabsContent value="regular" className="pt-6">
            {hasRegularOrders ? (
              <div className="grid gap-6">
                {regularOrders.map((order) => <OrderCard key={order.id} order={order} />)}
              </div>
            ) : (
              <Card>
                <CardContent className="p-10 text-center">
                  <p className="text-muted-foreground">No new regular orders.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <Card>
            <CardContent className="p-10 text-center text-muted-foreground">
                No incoming orders yet.
            </CardContent>
        </Card>
      )}
    </div>
  );
}
