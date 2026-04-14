'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import React from 'react';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/subscriptions", label: "Subscriptions" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];


export function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map(link => (
                <Button key={link.href} variant="ghost" asChild>
                    <Link href={link.href}>{link.label}</Link>
                </Button>
            ))}
            <Button asChild>
              <Link href="/login">Login / Signup</Link>
            </Button>
          </nav>
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu />
                        <span className="sr-only">Open Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <div className="p-4">
                        <Link href="/" className="mb-8 block" onClick={() => setOpen(false)}>
                            <Logo />
                        </Link>
                        <nav className="flex flex-col items-start space-y-4">
                             {navLinks.map(link => (
                                <Button key={link.href} variant="link" asChild className="text-lg" onClick={() => setOpen(false)}>
                                    <Link href={link.href}>{link.label}</Link>
                                </Button>
                            ))}
                            <Button asChild className="w-full mt-4" onClick={() => setOpen(false)}>
                                <Link href="/login">Login / Signup</Link>
                            </Button>
                        </nav>
                    </div>
                </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
