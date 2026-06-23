
"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { PlayCircle, Trophy, Activity, Calendar, Sparkles, ChevronRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { CheckInStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { EDUCATIONAL_CONTENT } from '@/lib/program-data';

const VertebraIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2v20M9 6h6M8 10h8M9 14h6M8 18h8" />
    <circle cx="12" cy="12" r="10" strokeOpacity="0.1" />
  </svg>
);

export default function Home() {
  const { profile, days, progressPercentage, isLoaded, isAuthenticated, currentQuote, addCheckIn } = useProgramStore();
  const [greeting, setGreeting] = useState('');
  const [checkInOpen, setCheckInOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoaded, isAuthenticated, router]);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Bom dia');
    else if (hour < 18) setGreeting('Boa tarde');
    else setGreeting('Boa noite');
  }, []);

  if (!isLoaded || !isAuthenticated) return null;

  const currentDayNum = profile.completedDays.length + 1;
  const currentDay = days.find(d => d.day === currentDayNum) || days[days.length - 1];
  const remainingDays = 30 - profile.completedDays.length;

  const handleCheckIn = (status: CheckInStatus) => {
    const feedback = addCheckIn(status);
    setCheckInOpen(false);
    toast({
      title: "Check-in Realizado!",
      description: feedback,
    });
  };

  return (
    <div className="min-h-screen pb-24 bg-background relative overflow-hidden">
      {/* Elemento Anatômico Decorativo */}
      <div className="absolute top-40 -right-20 opacity-[0.03] pointer-events-none rotate-12">
        <VertebraIcon className="w-64 h-64" />
      </div>

      <header className="bg-primary text-white p-6 pb-20 rounded-b-[2.5rem] shadow-lg relative">
        <div className="max-w-md mx-auto flex justify-between items-start">
          <div>
            <h1 className="text-[10px] font-bold opacity-70 uppercase tracking-[0.2em] font-headline">SUPER COLUNA</h1>
            <p className="text-2xl font-bold mt-1">{greeting ? `${greeting}, ${profile.name}!` : 'Bem-vindo!'}</p>
            <p className="text-primary-foreground/70 text-xs font-medium">Faltam {remainingDays} dias para seu novo hábito.</p>
          </div>
          <div className="bg-white/10 p-2.5 rounded-2xl backdrop-blur-md border border-white/20">
            <Activity className="w-5 h-5" />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 -mt-12 space-y-8 relative z-10">
        <Card className="shadow-2xl border-none bg-white/95 backdrop-blur-sm rounded-[2rem]">
          <CardContent className="p-6">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">PROGRESSO ATUAL</h2>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl font-black text-primary">{currentDayNum}</span>
                  <span className="text-sm font-medium text-muted-foreground">/ 30 dias</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-accent uppercase tracking-tighter">{progressPercentage}% CONCLUÍDO</p>
                <div className="flex items-center gap-1 justify-end text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span className="text-[10px] font-bold">{profile.streak} DIAS SEGUIDOS</span>
                </div>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-2 bg-secondary" />
            
            <div className="mt-6 flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <div className="flex items-center gap-3">
                <div className="bg-primary text-white p-2.5 rounded-xl shadow-lg shadow-primary/20">
                  <PlayCircle className="w-5 h-5" />
                </div>
                <div className="max-w-[120px]">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">PRÓXIMA SESSÃO</p>
                  <p className="text-sm font-bold text-primary truncate">{currentDay.exercises[0].title}</p>
                </div>
              </div>
              <Link href={`/program/${currentDayNum}`}>
                <Button size="sm" className="rounded-full px-6 font-bold shadow-md transition-all active:scale-95">
                  COMEÇAR
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {currentQuote && (
          <section className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-primary/5 shadow-sm animate-in fade-in duration-1000">
             <div className="flex items-start gap-3">
               <Sparkles className="w-4 h-4 text-accent shrink-0 mt-1" />
               <p className="text-xs italic text-muted-foreground leading-relaxed font-medium">
                 "{currentQuote}"
               </p>
             </div>
          </section>
        )}

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-lg font-headline">Entenda Sua Coluna</h3>
          </div>
          <div className="space-y-3">
            {EDUCATIONAL_CONTENT.map((video, i) => (
              <Dialog key={i}>
                <DialogTrigger asChild>
                  <Card className="hover:bg-primary/5 transition-all cursor-pointer border-none shadow-sm group rounded-2xl">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <PlayCircle className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-bold text-foreground/80">{video.title}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-md rounded-[2.5rem] p-0 overflow-hidden border-none">
                  <div className="aspect-video">
                    <iframe 
                      className="w-full h-full" 
                      src={video.url} 
                      title={video.title} 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    ></iframe>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="font-bold text-lg font-headline">Acesso Rápido</h3>
          <div className="grid grid-cols-2 gap-4">
            <Dialog open={checkInOpen} onOpenChange={setCheckInOpen}>
              <DialogTrigger asChild>
                <Card className="hover:bg-accent/5 transition-all cursor-pointer border-none shadow-sm rounded-2xl active:scale-95">
                  <CardContent className="p-5 flex flex-col items-center text-center gap-3">
                    <div className="bg-accent/10 p-3 rounded-full">
                      <Activity className="w-6 h-6 text-accent" />
                    </div>
                    <span className="text-sm font-bold">Check-in</span>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-xs rounded-[2.5rem] p-8 border-none">
                <div className="text-center space-y-4">
                  <h2 className="font-headline text-xl font-bold">Como está sua lombar agora?</h2>
                  <div className="grid gap-2 pt-4">
                    {(['Muito melhor', 'Melhor', 'Igual', 'Pior', 'Muito pior'] as CheckInStatus[]).map((status) => (
                      <Button 
                        key={status} 
                        variant="outline" 
                        className="rounded-2xl h-12 font-bold border-2 hover:border-primary transition-all text-xs"
                        onClick={() => handleCheckIn(status)}
                      >
                        {status}
                      </Button>
                    ))}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            
            <Link href="/bonus">
              <Card className="hover:bg-primary/5 transition-all cursor-pointer border-none shadow-sm rounded-2xl h-full active:scale-95">
                <CardContent className="p-5 flex flex-col items-center text-center gap-3">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-bold">Ferramentas</span>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
