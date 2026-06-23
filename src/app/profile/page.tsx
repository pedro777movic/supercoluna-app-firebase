"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogOut, Mail, Settings, Calendar, History, Download } from 'lucide-react';

export default function ProfilePage() {
  const { profile, isLoaded, progressPercentage } = useProgramStore();

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="bg-white p-8 border-b text-center space-y-4">
        <div className="relative inline-block">
          <Avatar className="w-24 h-24 mx-auto border-4 border-primary/10 shadow-xl">
            <AvatarImage src={`https://picsum.photos/seed/${profile.name}/200`} />
            <AvatarFallback>{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-0 right-0 bg-accent text-white p-1.5 rounded-full border-2 border-white shadow-lg">
            <Settings className="w-4 h-4" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold font-headline">{profile.name}</h1>
          <p className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
            <Mail className="w-3 h-3" /> {profile.email}
          </p>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-md mx-auto">
        <section className="grid grid-cols-3 gap-2">
          <div className="bg-white p-3 rounded-2xl text-center shadow-sm">
            <p className="text-[10px] font-bold text-muted-foreground uppercase">Dias</p>
            <p className="text-xl font-black text-primary">{profile.completedDays.length}</p>
          </div>
          <div className="bg-white p-3 rounded-2xl text-center shadow-sm">
            <p className="text-[10px] font-bold text-muted-foreground uppercase">Streak</p>
            <p className="text-xl font-black text-accent">{profile.streak}</p>
          </div>
          <div className="bg-white p-3 rounded-2xl text-center shadow-sm">
            <p className="text-[10px] font-bold text-muted-foreground uppercase">Progresso</p>
            <p className="text-xl font-black text-primary">{progressPercentage}%</p>
          </div>
        </section>

        {progressPercentage === 100 && (
          <Card className="bg-primary text-white border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Download className="w-5 h-5 text-accent" />
                Seu Certificado
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm opacity-90">Parabéns! Você concluiu os 30 dias do programa Super Coluna.</p>
              <Button variant="secondary" className="w-full rounded-full font-bold">
                Baixar Certificado Digital
              </Button>
            </CardContent>
          </Card>
        )}

        <section className="space-y-3">
          <h3 className="font-bold text-lg font-headline flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            Histórico de Check-ins
          </h3>
          <div className="space-y-2">
            {profile.history.checkIns.length > 0 ? (
              profile.history.checkIns.slice().reverse().map((check, i) => (
                <div key={i} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{new Date(check.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full uppercase">
                    {check.lumbarStatus}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-center text-muted-foreground py-8">Nenhum check-in registrado ainda.</p>
            )}
          </div>
        </section>

        <Button variant="destructive" className="w-full rounded-xl gap-2 mt-8">
          <LogOut className="w-4 h-4" /> Sair do Aplicativo
        </Button>
      </main>

      <BottomNav />
    </div>
  );
}
