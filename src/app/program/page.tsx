"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ProgramPage() {
  const { days, profile, isLoaded } = useProgramStore();

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="p-6 bg-white border-b">
        <h1 className="text-2xl font-bold font-headline text-primary">Programa 30 Dias</h1>
        <p className="text-muted-foreground text-sm">Siga o roteiro passo a passo.</p>
      </header>

      <main className="p-4 space-y-3 max-w-md mx-auto">
        {days.map((day) => {
          const isCompleted = profile.completedDays.includes(day.day);
          const isNext = day.day === profile.completedDays.length + 1;
          const isLocked = day.day > profile.completedDays.length + 1;

          return (
            <Link 
              key={day.day} 
              href={isLocked ? '#' : `/program/${day.day}`}
              className={cn(isLocked && "pointer-events-none opacity-60")}
            >
              <Card className={cn(
                "border-none shadow-sm hover:shadow-md transition-all",
                isNext && "ring-2 ring-primary bg-primary/5"
              )}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg",
                      isCompleted ? "bg-accent text-white" : isNext ? "bg-primary text-white" : "bg-secondary text-muted-foreground"
                    )}>
                      {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : day.day}
                    </div>
                    <div>
                      <h3 className="font-bold">Dia {day.day}</h3>
                      <p className="text-xs text-muted-foreground">
                        {isCompleted ? "Concluído" : isNext ? "Próximo agora" : "Aguardando"}
                      </p>
                    </div>
                  </div>
                  <div>
                    {isLocked ? <Lock className="w-5 h-5 text-muted-foreground" /> : <ChevronRight className="w-5 h-5 text-muted-foreground" />}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </main>

      <BottomNav />
    </div>
  );
}
