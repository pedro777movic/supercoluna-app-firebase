"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Star, Target, Zap, Shield, Award, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

const ACHIEVEMENTS = [
  { id: 'first', title: 'Primeiro Passo', desc: 'Você iniciou sua jornada.', icon: Award, condition: (p: any) => p.completedDays.length >= 1 },
  { id: 'streak3', title: 'Foco Inicial', desc: 'Os hábitos começam a se formar.', icon: Zap, condition: (p: any) => p.streak >= 3 },
  { id: 'streak7', title: 'Comprometimento', desc: 'Uma semana completa de dedicação.', icon: Star, condition: (p: any) => p.streak >= 7 },
  { id: 'half', title: 'Metade do Caminho', desc: 'Você já percorreu metade do caminho.', icon: Shield, condition: (p: any) => p.completedDays.length >= 15 },
  { id: 'habit', title: 'Hábito Forte', desc: 'Seu novo hábito está ficando mais forte.', icon: Target, condition: (p: any) => p.completedDays.length >= 21 },
  { id: 'veteran', title: 'Super Coluna', desc: 'Parabéns por concluir o desafio.', icon: Trophy, condition: (p: any) => p.completedDays.length >= 30 },
  { id: 'exercises100', title: 'Mestre do Movimento', desc: 'Consistência gera transformação.', icon: Crown, condition: (p: any) => p.totalExercises >= 100 },
];

export default function AchievementsPage() {
  const { profile, isLoaded } = useProgramStore();

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="p-6 bg-white border-b">
        <h1 className="text-2xl font-bold font-headline text-primary">Minhas Conquistas</h1>
        <p className="text-muted-foreground text-sm">Celebre cada marco da sua jornada.</p>
      </header>

      <main className="p-4 grid grid-cols-2 gap-4 max-w-md mx-auto">
        {ACHIEVEMENTS.map((ach) => {
          const isUnlocked = ach.condition(profile);
          const Icon = ach.icon;

          return (
            <Card 
              key={ach.id} 
              className={cn(
                "border-none shadow-sm transition-all text-center flex flex-col items-center justify-center p-6 gap-3",
                isUnlocked ? "bg-white" : "bg-secondary/50 grayscale opacity-60"
              )}
            >
              <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center mb-2",
                isUnlocked ? "bg-accent/10 text-accent shadow-inner" : "bg-muted text-muted-foreground"
              )}>
                <Icon className="w-10 h-10" />
              </div>
              <div>
                <h3 className="font-bold text-sm">{ach.title}</h3>
                <p className="text-[10px] text-muted-foreground mt-1 leading-tight">{ach.desc}</p>
              </div>
              {!isUnlocked && (
                <div className="mt-2 bg-muted px-2 py-0.5 rounded-full text-[8px] font-bold text-muted-foreground uppercase tracking-widest">
                  Bloqueado
                </div>
              )}
            </Card>
          );
        })}
      </main>

      <BottomNav />
    </div>
  );
}
