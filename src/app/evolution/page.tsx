"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Sparkles, TrendingDown, Info, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { aiProgressNarrative } from '@/ai/flows/ai-progress-narrative-flow';

export default function EvolutionPage() {
  const { profile, isLoaded } = useProgramStore();
  const [narrative, setNarrative] = useState<string | null>(null);
  const [loadingNarrative, setLoadingNarrative] = useState(false);

  useEffect(() => {
    async function fetchNarrative() {
      if (!profile.initialAssessment || profile.history.assessments.length < 2) return;
      
      setLoadingNarrative(true);
      const initial = profile.initialAssessment;
      const current = profile.history.assessments[profile.history.assessments.length - 1];

      try {
        const result = await aiProgressNarrative({
          userName: profile.name,
          initialPainLevel: initial.painLevel,
          initialMorningStiffness: initial.morningStiffness,
          initialSittingPain: initial.sittingPain,
          initialWalkingPain: initial.walkingPain,
          initialDifficultyBending: initial.difficultyBending,
          currentPainLevel: current.painLevel,
          currentMorningStiffness: current.morningStiffness,
          currentSittingPain: current.sittingPain,
          currentWalkingPain: current.walkingPain,
          currentDifficultyBending: current.difficultyBending,
        });
        setNarrative(result.narrativeSummary);
      } catch (e) {
        console.error("AI Narrative error", e);
      } finally {
        setLoadingNarrative(false);
      }
    }

    if (isLoaded) {
      fetchNarrative();
    }
  }, [isLoaded, profile]);

  if (!isLoaded) return null;

  const chartData = profile.history.assessments.map(a => ({
    date: new Date(a.date!).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    dor: a.painLevel,
    rigidez: a.morningStiffness,
  }));

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="p-6 bg-white border-b">
        <h1 className="text-2xl font-bold font-headline text-primary">Minha Evolução</h1>
        <p className="text-muted-foreground text-sm">Visualize seus resultados concretos.</p>
      </header>

      <main className="p-4 space-y-6 max-w-md mx-auto">
        <Card className="border-none shadow-sm overflow-hidden bg-gradient-to-br from-primary to-primary/90 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              ANÁLISE SUPER COLUNA
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingNarrative ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 bg-white/20 rounded w-full"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
                <div className="h-4 bg-white/20 rounded w-5/6"></div>
              </div>
            ) : narrative ? (
              <p className="text-sm leading-relaxed italic opacity-90 whitespace-pre-wrap">{narrative}</p>
            ) : (
              <div className="flex flex-col items-center text-center gap-4 py-4">
                <AlertCircle className="w-10 h-10 opacity-50" />
                <p className="text-sm opacity-80">
                  Realize check-ins e avaliações periódicas para gerar sua narrativa de evolução com Inteligência Artificial.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <section className="space-y-4">
          <h3 className="font-bold flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-accent" />
            Nível de Dor & Rigidez
          </h3>
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} domain={[0, 10]} />
                  <Line type="monotone" dataKey="dor" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="rigidez" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-4 text-[10px] font-bold uppercase">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span>Dor Lombar</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span>Rigidez Matinal</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-4 text-center">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Dias Seguidos</p>
              <p className="text-3xl font-black text-primary">{profile.streak}</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-4 text-center">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Exercícios</p>
              <p className="text-3xl font-black text-accent">{profile.totalExercises}</p>
            </CardContent>
          </Card>
        </section>

        <Card className="border-none shadow-sm bg-secondary/30">
          <CardContent className="p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-primary shrink-0 mt-1" />
            <p className="text-xs text-muted-foreground">
              A evolução é um processo contínuo. Mesmo em dias em que a dor pareça igual, seu corpo está se fortalecendo e criando resiliência.
            </p>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
