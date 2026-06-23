"use client"

import { BottomNav } from '@/components/navigation/bottom-nav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BONUS_ROUTINES } from '@/lib/program-data';
import { Button } from '@/components/ui/button';
import { ChevronLeft, PlayCircle } from 'lucide-react';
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

      <main className="p-4 space-y-4 max-w-md mx-auto">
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
              <p className="text-sm text-muted-foreground">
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
