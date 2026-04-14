'use client';
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "../logo";
import { User, Briefcase, Store, HardHat } from 'lucide-react';
import React from 'react';
import { Textarea } from "../ui/textarea";

const roleIcons: { [key: string]: React.ElementType } = {
  Farmer: User,
  Mentor: Briefcase,
  'Shop Owner': Store,
  Labourer: HardHat,
};


export function SignupForm() {
    const searchParams = useSearchParams();
    const role = searchParams.get('role') || 'Farmer';
    const Icon = roleIcons[role] || User;
    const redirectUrl = role === 'Shop Owner' ? '/dashboard/orders' : '/dashboard';

  return (
    <div className="w-full max-w-md">
       <Link href="/" className="mb-6 flex justify-center">
        <Logo />
      </Link>
      <Card>
        <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
                <div className="p-3 rounded-full bg-primary/10">
                    <Icon className="h-10 w-10 text-primary" />
                </div>
            </div>
            <div>
                <CardTitle className="font-headline text-2xl">Create {role} Account</CardTitle>
                <CardDescription>Enter your details below to join AgriMentor.</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
            <form className="space-y-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor={`${role}-name`}>Full Name</Label>
                    <Input id={`${role}-name`} placeholder="Your Name" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor={`${role}-phone`}>Phone Number</Label>
                    <Input id={`${role}-phone`} type="tel" placeholder="Your Phone Number" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`${role}-email`}>Email</Label>
                <Input id={`${role}-email`} type="email" placeholder="m@example.com" required />
              </div>

              {role === 'Labourer' && (
                <>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor={`${role}-location`}>Location</Label>
                        <Input id={`${role}-location`} placeholder="e.g., Pune" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`${role}-experience`}>Experience (Years)</Label>
                        <Input id={`${role}-experience`} type="number" placeholder="e.g., 5" required />
                    </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor={`${role}-rate`}>Rate per day (INR)</Label>
                  <Input id={`${role}-rate`} type="number" placeholder="e.g., 1500" required />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor={`${role}-skills`}>Skills</Label>
                  <Textarea id={`${role}-skills`} placeholder="e.g., Sowing, Weeding, Tractor Driving..." required />
                </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor={`${role}-password`}>Password</Label>
                <Input id={`${role}-password`} type="password" required />
              </div>
              
              <Button type="submit" className="w-full" asChild>
                <Link href={redirectUrl}>Create Account</Link>
              </Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Sign up with Google
              </Button>
            </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href={`/login?role=${role}`} className="underline font-semibold">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
