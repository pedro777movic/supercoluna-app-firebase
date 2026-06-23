"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, CheckCircle2, Play, Info } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DayDetailsPage() {
  const { day: dayParam } = useParams();
  const router = useRouter();
  const dayNum = parseInt(dayParam as string);
  const { days, toggleExercise, isLoaded } = useProgramStore();

  const dayData = days.find(d => d.day === dayNum);

  if (!isLoaded || !dayData) return null;

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="p-4 bg-white border-b flex items-center gap-4 sticky top-0 z-10">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <div>
          <h1 className="font-bold font-headline text-lg">Dia {dayNum}</h1>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">RECUPERAÇÃO ATIVA</p>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-md mx-auto">
        <div className="space-y-4">
          {dayData.exercises.map((exercise) => (
            <Card key={exercise.id} className="overflow-hidden border-none shadow-sm">
              <div className="aspect-video bg-black relative">
                 <iframe 
                  className="w-full h-full"
                  src={exercise.videoUrl} 
                  title={exercise.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{exercise.title}</h3>
                  <Button 
                    variant={exercise.completed ? "accent" : "outline"} 
                    size="sm"
                    className="rounded-full gap-2 font-bold"
                    onClick={() => toggleExercise(dayNum, exercise.id)}
                  >
                    {exercise.completed ? <CheckCircle2 className="w-4 h-4" /> : "Marcar Concluído"}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {exercise.description}
                </p>
                
                <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                  <div className="flex items-center gap-1 bg-secondary px-3 py-1 rounded-full text-[10px] font-bold text-muted-foreground shrink-0">
                    <Play className="w-3 h-3" /> 2 MIN
                  </div>
                  <div className="flex items-center gap-1 bg-secondary px-3 py-1 rounded-full text-[10px] font-bold text-muted-foreground shrink-0">
                    <Info className="w-3 h-3" /> MODERADO
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {dayData.completed && (
          <Card className="bg-primary text-white border-none text-center">
            <CardContent className="p-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 mx-auto text-accent" />
              <h2 className="text-xl font-bold">Dia {dayNum} Concluído!</h2>
              <p className="text-sm opacity-90">Ótimo trabalho. Sua coluna agradece a dedicação de hoje.</p>
              <Button asChild className="w-full bg-white text-primary hover:bg-white/90 rounded-full font-bold">
                <Link href="/program">VOLTAR AO PROGRAMA</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
