import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from '@/components/ui/table';
import { ShoppingCart, Plus, Minus } from 'lucide-react';


const materialsData = [
    { name: 'Wheat Seeds (High-Yield Variety)', quantity: '20 kg', price: 1500 },
    { name: 'Urea Fertilizer', quantity: '50 kg', price: 1200 },
    { name: 'DAP Fertilizer', quantity: '50 kg', price: 1800 },
    { name: 'Organic Pesticide', quantity: '5 Liters', price: 2500 },
    { name: 'Weedicide', quantity: '2 Liters', price: 800 },
];

const totalCost = materialsData.reduce((acc, item) => acc + item.price, 0);

export default function MaterialsPage() {
  return (
    <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-headline font-bold">Materials Required for Your Crop</h1>
            <p className="text-lg text-muted-foreground mt-2">Auto-generated list for Wheat on 5 acres of land.</p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShoppingCart /> Raw Materials</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">
                                <Checkbox checked />
                            </TableHead>
                            <TableHead>Item</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead className="text-right">Price</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {materialsData.map((item) => (
                            <TableRow key={item.name}>
                                <TableCell>
                                    <Checkbox defaultChecked />
                                </TableCell>
                                <TableCell className="font-medium">{item.name}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-6 w-6"><Minus className="h-3 w-3" /></Button>
                                        <span>{item.quantity}</span>
                                        <Button variant="outline" size="icon" className="h-6 w-6"><Plus className="h-3 w-3" /></Button>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">₹{item.price.toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={3} className="font-bold text-lg">Total Estimated Cost</TableCell>
                            <TableCell className="text-right font-bold text-lg">₹{totalCost.toLocaleString()}</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </CardContent>
             <CardFooter className="flex justify-end p-6">
                <Button size="lg" asChild>
                    <Link href="/subscribe/payment">Proceed to Checkout</Link>
                </Button>
            </CardFooter>
        </Card>
    </div>
  );
}
