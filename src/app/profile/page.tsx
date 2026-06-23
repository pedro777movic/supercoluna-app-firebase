
"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogOut, Mail, Settings, Calendar, History, Download, Award } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { profile, isLoaded, progressPercentage, logout } = useProgramStore();
  const { toast } = useToast();

  if (!isLoaded) return null;

  const handleDownloadCertificate = () => {
    toast({
      title: "Certificado solicitado",
      description: "Seu certificado digital está sendo gerado e o download começará em instantes.",
    });
  };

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
          <Card className="bg-primary text-white border-none shadow-lg animate-in zoom-in duration-500">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg font-headline">
                <Award className="w-6 h-6 text-accent" />
                Seu Certificado
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm opacity-90 leading-relaxed">
                Certificamos que <strong>{profile.name}</strong> concluiu com sucesso o Desafio 30 Dias Super Coluna, demonstrando comprometimento com sua mobilidade, fortalecimento e qualidade de vida.
              </p>
              <Button 
                variant="secondary" 
                className="w-full rounded-full font-bold shadow-lg active:scale-95 transition-all"
                onClick={handleDownloadCertificate}
              >
                <Download className="w-4 h-4 mr-2" /> Baixar Certificado Digital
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
                <div key={i} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm border border-black/5">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{new Date(check.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <span className="text-[10px] font-bold text-accent bg-accent/10 px-3 py-1 rounded-full uppercase tracking-tighter">
                    {check.lumbarStatus}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-10 bg-secondary/30 rounded-2xl">
                <History className="w-10 h-10 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Nenhum check-in registrado ainda.</p>
              </div>
            )}
          </div>
        </section>

        <Button 
          variant="ghost" 
          className="w-full rounded-xl gap-2 mt-8 text-destructive hover:bg-destructive/5 active:scale-95 transition-all"
          onClick={logout}
        >
          <LogOut className="w-4 h-4" /> Sair do Aplicativo
        </Button>
      </main>

      <BottomNav />
    </div>
  );
}
