"use client"

import { BottomNav } from '@/components/navigation/bottom-nav';
import { Card, CardContent } from '@/components/ui/card';
import { BONUS_ROUTINES } from '@/lib/program-data';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function BonusPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen pb-24 bg-background">
      <header className="p-6 bg-white border-b flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold font-headline text-primary">Área de Bônus</h1>
          <p className="text-muted-foreground text-sm">Potencialize seus resultados diários.</p>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-md mx-auto">
        <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 flex gap-3">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Estas rotinas foram desenhadas para momentos específicos do seu dia. Elas não substituem o programa principal, mas ajudam a manter sua coluna protegida durante atividades rotineiras.
          </p>
        </div>

        {BONUS_ROUTINES.map((routine) => (
          <Card key={routine.id} className="overflow-hidden border-none shadow-sm group">
            <div className="aspect-video bg-black relative">
               <iframe 
                className="w-full h-full"
                src={routine.videoUrl} 
                title={routine.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-lg mb-1">{routine.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {routine.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </main>

      <BottomNav />
    </div>
  );
}
