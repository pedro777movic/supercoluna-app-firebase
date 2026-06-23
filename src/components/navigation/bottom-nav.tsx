"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, LineChart, Award, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'Programa', icon: Calendar, href: '/program' },
  { label: 'Evolução', icon: LineChart, href: '/evolution' },
  { label: 'Conquistas', icon: Award, href: '/achievements' },
  { label: 'Perfil', icon: User, href: '/profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t border-border px-4 py-2 flex justify-between items-center md:hidden pb-safe">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;
        
        return (
          <Link 
            key={item.href} 
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300",
              isActive ? "text-primary scale-110" : "text-muted-foreground opacity-60 hover:opacity-100"
            )}
          >
            <Icon className={cn("w-6 h-6", isActive && "fill-primary/10")} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
