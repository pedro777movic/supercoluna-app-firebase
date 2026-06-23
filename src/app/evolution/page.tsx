
"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { Sparkles, TrendingDown, Info, AlertCircle, Calendar, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { aiProgressNarrative } from '@/ai/flows/ai-progress-narrative-flow';

export default function EvolutionPage() {
  const { profile, isLoaded } = useProgramStore();
  const [narrative, setNarrative] = useState<string | null>(null);
  const [loadingNarrative, setLoadingNarrative] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

    if (isLoaded && mounted) {
      fetchNarrative();
    }
  }, [isLoaded, mounted, profile]);

  if (!isLoaded) return null;

  const chartData = profile.history.assessments.map(a => ({
    date: a.date ? new Date(a.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) : '',
    dor: a.painLevel,
    rigidez: a.morningStiffness,
  }));

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="p-8 bg-white border-b text-center">
        <h1 className="text-2xl font-black font-headline text-primary">Minha Evolução</h1>
        <p className="text-muted-foreground text-sm font-medium">Resultados da sua jornada de saúde.</p>
      </header>

      <main className="p-4 space-y-6 max-w-md mx-auto">
        <Card className="border-none shadow-xl overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-white relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="w-24 h-24" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black tracking-[0.2em] flex items-center gap-2">
              ANÁLISE SUPER COLUNA
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingNarrative ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 bg-white/20 rounded w-full"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            ) : narrative ? (
              <p className="text-sm leading-relaxed italic opacity-90 whitespace-pre-wrap">{narrative}</p>
            ) : (
              <div className="flex flex-col items-center text-center gap-4 py-4">
                <AlertCircle className="w-8 h-8 opacity-50" />
                <p className="text-xs opacity-80 font-medium">
                  {profile.history.assessments.length < 2 
                    ? "Realize um novo check-in para gerar sua análise evolutiva."
                    : "Carregando sua análise personalizada..."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <section className="space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2 px-2">
            <TrendingDown className="w-5 h-5 text-accent" />
            Nível de Dor & Rigidez
          </h3>
          <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
            <CardContent className="pt-8 h-72">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} domain={[0, 10]} dx={-10} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line type="monotone" dataKey="dor" stroke="hsl(var(--primary))" strokeWidth={4} dot={{ r: 5, strokeWidth: 2, fill: 'white' }} />
                    <Line type="monotone" dataKey="rigidez" stroke="hsl(var(--accent))" strokeWidth={4} dot={{ r: 5, strokeWidth: 2, fill: 'white' }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full bg-secondary/20 animate-pulse rounded-xl" />
              )}
              <div className="flex justify-center gap-6 mt-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
                  <span>Dor Lombar</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-accent rounded-full"></div>
                  <span>Rigidez</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-sm bg-white rounded-[1.5rem]">
            <CardContent className="p-6 flex flex-col items-center gap-1">
              <Calendar className="w-5 h-5 text-primary opacity-50 mb-1" />
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Dias Ativos</p>
              <p className="text-3xl font-black text-primary">{profile.completedDays.length}</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white rounded-[1.5rem]">
            <CardContent className="p-6 flex flex-col items-center gap-1">
              <CheckCircle2 className="w-5 h-5 text-accent opacity-50 mb-1" />
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Check-ins</p>
              <p className="text-3xl font-black text-accent">{profile.history.checkIns.length}</p>
            </CardContent>
          </Card>
        </section>

        <Card className="border-none shadow-sm bg-primary/5 rounded-[1.5rem] border border-primary/10">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="bg-primary/10 p-2 rounded-xl">
              <Info className="w-5 h-5 text-primary shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed font-medium">
              Sua evolução é um processo de resiliência. Mesmo em dias sem mudanças drásticas, seu corpo está se adaptando e ficando mais forte.
            </p>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
