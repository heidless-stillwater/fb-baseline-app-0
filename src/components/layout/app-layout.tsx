'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  Album,
  BrainCircuit,
  LayoutGrid,
  Library,
  LogOut,
  Mail,
  MessageSquare,
  User,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Logo } from '@/components/icons/logo';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import Link from 'next/link';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/discography', label: 'Discography', icon: Album },
  { href: '/gallery', label: 'Gallery', icon: Library },
  { href: '/forum', label: 'Forum', icon: MessageSquare },
  { href: '/ai-discography', label: 'Discography AI', icon: BrainCircuit },
  { href: '/contact', label: 'Contact', icon: Mail },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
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
        <SidebarFooter className="flex-col gap-4">
           <Link href="/profile" passHref legacyBehavior>
             <Button variant="ghost" className="w-full justify-start gap-2 p-2 h-auto">
               <Avatar className="h-8 w-8">
                 <AvatarImage src="https://picsum.photos/seed/avatar/100/100" />
                 <AvatarFallback>CC</AvatarFallback>
               </Avatar>
               <div className="flex flex-col items-start group-data-[collapsible=icon]:hidden">
                 <span className="font-semibold">Fan Account</span>
                 <span className="text-xs text-muted-foreground">View Profile</span>
               </div>
             </Button>
           </Link>
          <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={logout} tooltip="Log Out">
                  <LogOut />
                  <span>Log Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
