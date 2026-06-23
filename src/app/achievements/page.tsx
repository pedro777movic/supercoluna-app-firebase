"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Star, Target, Zap, Shield, Award, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

const ACHIEVEMENTS = [
  { id: 'first', title: 'Primeiro Passo', desc: 'Sua jornada começou com coragem.', icon: Award, condition: (p: any) => p.completedDays.length >= 1 },
  { id: 'streak3', title: 'Foco Inicial', desc: '3 dias seguidos. O hábito desperta.', icon: Zap, condition: (p: any) => p.streak >= 3 },
  { id: 'streak7', title: 'Comprometimento', desc: 'Uma semana inteira de dedicação.', icon: Star, condition: (p: any) => p.streak >= 7 },
  { id: 'half', title: 'Metade do Caminho', desc: '15 dias. Você é imparável.', icon: Shield, condition: (p: any) => p.completedDays.length >= 15 },
  { id: 'habit', title: 'Hábito Forte', desc: '21 dias. A mudança se consolida.', icon: Target, condition: (p: any) => p.completedDays.length >= 21 },
  { id: 'veteran', title: 'Super Coluna', desc: '30 dias de vitória absoluta.', icon: Trophy, condition: (p: any) => p.completedDays.length >= 30 },
  { id: 'exercises100', title: 'Mestre do Movimento', desc: 'Mais de 100 exercícios concluídos.', icon: Crown, condition: (p: any) => p.totalExercises >= 100 },
];

export default function AchievementsPage() {
  const { profile, isLoaded } = useProgramStore();

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="p-8 bg-white border-b text-center">
        <h1 className="text-2xl font-black font-headline text-primary">Conquistas</h1>
        <p className="text-muted-foreground text-sm font-medium">Marcos da sua evolução e saúde.</p>
      </header>

      <main className="p-4 grid grid-cols-2 gap-5 max-w-md mx-auto">
        {ACHIEVEMENTS.map((ach) => {
          const isUnlocked = ach.condition(profile);
          const Icon = ach.icon;

          return (
            <Card 
              key={ach.id} 
              className={cn(
                "border-none shadow-md transition-all duration-500 text-center flex flex-col items-center justify-center p-6 gap-3 rounded-[2rem]",
                isUnlocked ? "bg-white scale-100 ring-2 ring-primary/5" : "bg-secondary/40 grayscale opacity-40 scale-95"
              )}
            >
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center mb-1 relative",
                isUnlocked ? "bg-primary/10 text-primary shadow-inner animate-in zoom-in duration-700" : "bg-muted text-muted-foreground"
              )}>
                {isUnlocked && (
                   <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-20"></div>
                )}
                <Icon className={cn("w-10 h-10", isUnlocked ? "drop-shadow-sm" : "")} />
              </div>
              <div className="space-y-1">
                <h3 className="font-black text-sm text-primary/80 uppercase tracking-tighter">{ach.title}</h3>
                <p className="text-[10px] text-muted-foreground leading-tight font-medium">{ach.desc}</p>
              </div>
              {!isUnlocked && (
                <div className="mt-1 bg-muted/80 px-3 py-1 rounded-full text-[8px] font-black text-muted-foreground uppercase tracking-widest">
                  Em busca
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
