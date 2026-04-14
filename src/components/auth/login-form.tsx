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

const roleIcons: { [key: string]: React.ElementType } = {
  Farmer: User,
  Mentor: Briefcase,
  'Shop Owner': Store,
  Labourer: HardHat,
};

export function LoginForm() {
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
            <CardTitle className="font-headline text-2xl">Sign in as a {role}</CardTitle>
            <CardDescription>Enter your credentials to access your dashboard</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
            <form className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor={`${role}-email`}>Email</Label>
                <Input id={`${role}-email`} type="email" placeholder="m@example.com" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Label htmlFor={`${role}-password`}>Password</Label>
                  <Link href="#" className="ml-auto inline-block text-sm underline">
                    Forgot your password?
                  </Link>
                </div>
                <Input id={`${role}-password`} type="password" required />
              </div>
              <Button type="submit" className="w-full" asChild>
                <Link href={redirectUrl}>Sign In</Link>
              </Button>
              <Button variant="outline" className="w-full">
                Sign in with Phone Number
              </Button>
            </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href={`/signup?role=${role}`} className="underline font-semibold">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
