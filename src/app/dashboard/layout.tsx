"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Bell,
  AreaChart,
  Sprout,
  Store,
  Users,
  User,
  Settings,
  Search,
  LogOut,
  ChevronDown,
  ClipboardList,
  ClipboardCheck,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const navItems = [
  { href: "/dashboard", icon: AreaChart, label: "Dashboard" },
  { href: "/dashboard/soil-test", icon: Sprout, label: "Soil & Crops" },
  { href: "/dashboard/marketplace", icon: Store, label: "Marketplace" },
  { href: "/dashboard/labour", icon: Users, label: "Labour" },
  { href: "/dashboard/hires", icon: ClipboardCheck, label: "My Hires" },
  { href: "/dashboard/orders", icon: ClipboardList, label: "Orders" },
  { href: "/dashboard/mentor", icon: User, label: "My Mentor" },
  { href: "/dashboard/settings", icon: Settings, label: "Settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <div className="p-2 flex items-center h-16 border-b">
              <Logo />
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href}>
                    <SidebarMenuButton
                      isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                      tooltip={item.label}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <Link href="/">
                    <SidebarMenuButton>
                        <LogOut />
                        <span>Logout</span>
                    </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-primary text-primary-foreground px-4 md:px-6">
            <SidebarTrigger className="md:hidden text-primary-foreground hover:bg-primary-foreground/20" />
            <div className="w-full flex-1">
              <form>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-primary-foreground/70" />
                  <Input
                    type="search"
                    placeholder="Search anything..."
                    className="w-full appearance-none bg-primary-foreground/10 border-none text-primary-foreground placeholder:text-primary-foreground/70 pl-8 shadow-none md:w-2/3 lg:w-1/3 focus-visible:ring-primary-foreground"
                  />
                </div>
              </form>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary-foreground/20">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Toggle notifications</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-auto p-1 rounded-full flex items-center gap-2 hover:bg-primary-foreground/20">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="https://picsum.photos/seed/farmer_avatar/100/100" alt="Farmer" />
                    <AvatarFallback>RP</AvatarFallback>
                  </Avatar>
                  <div className="hidden md:flex flex-col items-start">
                    <span className="text-sm font-medium">Ramesh Patel</span>
                    <span className="text-xs text-primary-foreground/80">Crop Support Plan</span>
                  </div>
                  <ChevronDown className="h-4 w-4 hidden md:inline" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
