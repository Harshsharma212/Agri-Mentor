import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { User, Users, Sprout, ShoppingCart, Tractor } from "lucide-react";
import Link from "next/link";
import { WeatherPreviewClient } from "@/components/landing/weather-preview-client";

export default function FarmerDashboard() {
  const farmer = {
    name: "Ramesh Kumar",
    landSize: "5 Acres",
    soilTestStatus: "Completed",
    selectedCrop: "Wheat",
    subscriptionStatus: "Crop Support Plan",
    cropProgress: 65,
  };

  const upcomingTasks = [
    { title: "Fertilizer Application - Stage 2", due: "In 2 days" },
    { title: "Irrigation Cycle", due: "In 4 days" },
    { title: "Pest Scouting", due: "In 5 days" },
  ];

  return (
    <div className="grid gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selected Crop</CardTitle>
            <Sprout className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{farmer.selectedCrop}</div>
            <p className="text-xs text-muted-foreground">Rabi Season</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Land Size</CardTitle>
            <Tractor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{farmer.landSize}</div>
            <p className="text-xs text-muted-foreground">Soil Test: {farmer.soilTestStatus}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscription</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{farmer.subscriptionStatus}</div>
            <p className="text-xs text-muted-foreground">Renews on 24-12-2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">EMI Status</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹12,000 / ₹40,000</div>
            <p className="text-xs text-muted-foreground">Next payment in 15 days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Crop Progress: {farmer.selectedCrop}</CardTitle>
            <CardDescription>Your crop is {farmer.cropProgress}% through its growth cycle.</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={farmer.cropProgress} className="w-full" />
            <div className="mt-4 text-sm text-muted-foreground">Next stage: Flowering (approx. 10 days)</div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
            <CardDescription>Stay on top of your farming schedule.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {upcomingTasks.map(task => (
                <li key={task.title} className="flex items-center justify-between">
                  <span className="font-medium">{task.title}</span>
                  <span className="text-sm text-muted-foreground">{task.due}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          <QuickActionCard title="Book Soil Test" icon={Sprout} href="/soil-testing" />
          <QuickActionCard title="Recommended Crops" icon={Sprout} href="/dashboard/soil-test" />
          <QuickActionCard title="Buy Raw Materials" icon={ShoppingCart} href="/dashboard/marketplace" />
          <QuickActionCard title="My Mentor" icon={User} href="/dashboard/mentor" />
          <QuickActionCard title="Hire Labour" icon={Users} href="/dashboard/labour" />
        </CardContent>
      </Card>

      <div>
        <WeatherPreviewClient />
      </div>
    </div>
  );
}

function QuickActionCard({ title, icon: Icon, href }: { title: string; icon: React.ElementType; href: string; }) {
  return (
    <Link href={href}>
      <Card className="hover:bg-accent hover:text-accent-foreground transition-colors h-full">
        <CardContent className="p-4 flex flex-col items-center justify-center text-center space-y-2 h-full">
          <Icon className="h-8 w-8" />
          <p className="font-semibold text-sm">{title}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
