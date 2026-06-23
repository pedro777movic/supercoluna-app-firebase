"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { PlayCircle, Trophy, Activity, Calendar, Sparkles, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CheckInStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { profile, days, progressPercentage, isLoaded, currentQuote, addCheckIn } = useProgramStore();
  const [greeting, setGreeting] = useState('Bem-vindo');
  const [checkInOpen, setCheckInOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Bom dia');
    else if (hour < 18) setGreeting('Boa tarde');
    else setGreeting('Boa noite');
  }, []);

  if (!isLoaded) return null;

  const currentDayNum = profile.completedDays.length + 1;
  const currentDay = days.find(d => d.day === currentDayNum) || days[days.length - 1];

  const handleCheckIn = (status: CheckInStatus) => {
    const feedback = addCheckIn(status);
    setCheckInOpen(false);
    toast({
      title: "Check-in Realizado!",
      description: feedback,
    });
  };

  return (
    <div className="min-h-screen pb-24">
      <header className="bg-primary text-white p-6 pb-20 rounded-b-[2rem] shadow-lg">
        <div className="max-w-md mx-auto flex justify-between items-start">
          <div>
            <h1 className="text-sm font-bold opacity-80 uppercase tracking-widest font-headline">SUPER COLUNA</h1>
            <p className="text-2xl font-bold mt-1">{greeting}, {profile.name}!</p>
            <p className="text-primary-foreground/80 text-sm">Sua jornada de recuperação continua.</p>
          </div>
          <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
            <Activity className="w-6 h-6" />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 -mt-12 space-y-6">
        <Card className="shadow-xl border-none">
          <CardContent className="p-6">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-sm font-medium text-muted-foreground">DIA ATUAL</h2>
                <p className="text-3xl font-bold text-primary">{currentDayNum} <span className="text-lg font-normal text-muted-foreground">de 30</span></p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-accent">{progressPercentage}% CONCLUÍDO</p>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-3 bg-secondary" />
            
            <div className="mt-6 flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <PlayCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">PRÓXIMA ATIVIDADE</p>
                  <p className="text-sm font-bold line-clamp-1">{currentDay.exercises[0].title}</p>
                </div>
              </div>
              <Link href={`/program/${currentDayNum}`}>
                <Button size="sm" className="bg-primary hover:bg-primary/90 rounded-full font-bold">
                  CONTINUAR
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <section className="bg-white p-4 rounded-2xl shadow-sm border border-primary/5">
           <div className="flex items-start gap-3">
             <Sparkles className="w-5 h-5 text-accent shrink-0 mt-1" />
             <p className="text-sm italic text-muted-foreground leading-relaxed">
               "{currentQuote}"
             </p>
           </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg font-headline">Acesso Rápido</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Dialog open={checkInOpen} onOpenChange={setCheckInOpen}>
              <DialogTrigger asChild>
                <Card className="hover:bg-accent/5 transition-colors cursor-pointer border-none shadow-sm">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                    <Activity className="w-8 h-8 text-accent" />
                    <span className="text-sm font-bold">Check-in</span>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-xs rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="text-center font-headline">Como está sua lombar agora?</DialogTitle>
                </DialogHeader>
                <div className="grid gap-2 pt-4">
                  {(['Muito melhor', 'Melhor', 'Igual', 'Pior', 'Muito pior'] as CheckInStatus[]).map((status) => (
                    <Button 
                      key={status} 
                      variant="outline" 
                      className="rounded-xl font-medium justify-center"
                      onClick={() => handleCheckIn(status)}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
            
            <Link href="/bonus" className="block">
              <Card className="hover:bg-accent/5 transition-colors cursor-pointer border-none shadow-sm">
                <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                  <Trophy className="w-8 h-8 text-primary" />
                  <span className="text-sm font-bold">Bônus</span>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {!profile.initialAssessment && (
          <Card className="bg-accent text-white border-none overflow-hidden relative">
            <CardContent className="p-5 flex justify-between items-center z-10 relative">
              <div className="space-y-1">
                <p className="font-bold text-lg">Avaliação Inicial</p>
                <p className="text-xs opacity-90">Personalize sua jornada e veja sua evolução.</p>
              </div>
              <Link href="/assessment">
                <Button variant="secondary" size="sm" className="rounded-full font-bold px-6">
                  Começar
                </Button>
              </Link>
            </CardContent>
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <AlertCircle className="w-24 h-24" />
            </div>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
