
"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProgramStore } from '@/hooks/use-program-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Mail, Lock, Eye, EyeOff, Activity, ChevronRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Componente de Logotipo/Ícone Anatômico
const SpineLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 text-primary">
    <path d="M12 2v20M9 6h6M8 10h8M9 14h6M8 18h8" />
    <circle cx="12" cy="12" r="10" strokeOpacity="0.1" />
  </svg>
);

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useProgramStore();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulação de delay para experiência premium
    await new Promise(resolve => setTimeout(resolve, 800));

    const success = login(email, password);

    if (success) {
      router.push('/');
    } else {
      setIsLoading(false);
      toast({
        variant: "destructive",
        title: "Erro de acesso",
        description: "Email ou senha incorretos.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -ml-40 -mb-40"></div>

      <div className="w-full max-w-md space-y-12 relative z-10">
        <header className="text-center space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex justify-center">
            <div className="bg-white p-4 rounded-[2rem] shadow-xl shadow-primary/10 border border-primary/5">
              <SpineLogo />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black font-headline tracking-tighter text-primary">SUPER COLUNA</h1>
            <p className="text-muted-foreground text-sm max-w-[280px] mx-auto leading-relaxed">
              Comece hoje sua jornada para uma coluna mais forte e uma vida com mais movimento.
            </p>
          </div>
        </header>

        <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-[2.5rem] bg-white/80 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          <CardHeader className="pb-2 text-center">
            <CardTitle className="text-lg font-bold">Acesse sua conta</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input 
                    id="email"
                    type="email"
                    placeholder="exemplo@coluna.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-12 h-14 rounded-2xl border-primary/10 bg-white focus:ring-primary focus:border-primary transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pass" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input 
                    id="pass"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-12 pr-12 h-14 rounded-2xl border-primary/10 bg-white focus:ring-primary focus:border-primary transition-all text-sm font-medium"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    ENTRAR
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <footer className="text-center animate-in fade-in duration-1000 delay-500">
          <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-[0.2em]">
            Tecnologia e Saúde Preventiva
          </p>
        </footer>
      </div>

      {/* Ilustração Discreta de Fundo (SVG de Vértebras Suaves) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none scale-150">
        <svg width="400" height="800" viewBox="0 0 100 200">
          <path d="M50 20 Q60 40 50 60 T50 100 T50 140 T50 180" stroke="currentColor" strokeWidth="2" fill="none" />
          {[20, 45, 70, 95, 120, 145, 170].map(y => (
             <rect key={y} x="40" y={y} width="20" height="8" rx="2" fill="currentColor" />
          ))}
        </svg>
      </div>
    </div>
  );
}
