"use client"

import { useProgramStore } from '@/hooks/use-program-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Assessment } from '@/lib/types';
import { cn } from '@/lib/utils';

const STEPS = [
  { key: 'painLevel', label: 'Qual seu nível de dor lombar hoje?', desc: '0 (sem dor) a 10 (dor extrema)' },
  { key: 'morningPain', label: 'Dor ao acordar', desc: 'Intensidade da dor logo nos primeiros minutos.' },
  { key: 'sittingPain', label: 'Dor ao ficar sentado', desc: 'Desconforto após 20 minutos na mesma posição.' },
  { key: 'walkingPain', label: 'Dor ao caminhar', desc: 'Limitação ou dor durante a caminhada.' },
  { key: 'morningStiffness', label: 'Rigidez pela manhã', desc: 'Sensação de "travamento" ou dificuldade de movimento.' },
  { key: 'difficultyBending', label: 'Dificuldade para abaixar', desc: 'Medo ou dor ao realizar flexão de tronco.' },
  { key: 'lockingSensation', label: 'Sensação de travamento', desc: 'Sentir que a coluna pode "travar" a qualquer momento.' },
  { key: 'generalMobility', label: 'Mobilidade geral', desc: 'Sua percepção de quão livre seu corpo está para se mover.' },
];

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [values, setValues] = useState<Partial<Assessment>>({
    painLevel: 5,
    morningPain: 5,
    sittingPain: 5,
    walkingPain: 5,
    morningStiffness: 5,
    difficultyBending: 5,
    lockingSensation: 5,
    generalMobility: 5,
  });
  const { updateAssessment } = useProgramStore();
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      updateAssessment(values as Assessment);
      router.push('/');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const stepInfo = STEPS[currentStep];

  return (
    <div className="min-h-screen bg-background p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold font-headline text-primary">Avaliação de Saúde</h1>
          <p className="text-muted-foreground text-sm">Passo {currentStep + 1} de {STEPS.length}</p>
          <div className="flex gap-1 justify-center mt-4">
            {STEPS.map((_, i) => (
              <div key={i} className={cn("h-1.5 w-full rounded-full transition-all", i <= currentStep ? "bg-primary" : "bg-secondary")}></div>
            ))}
          </div>
        </div>

        <Card className="border-none shadow-xl">
          <CardContent className="p-8 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold">{stepInfo.label}</h2>
              <p className="text-sm text-muted-foreground">{stepInfo.desc}</p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between font-bold text-primary text-4xl py-4 justify-center">
                {values[stepInfo.key as keyof Assessment]}
              </div>
              <Slider 
                value={[values[stepInfo.key as keyof Assessment] as number]} 
                onValueChange={(v) => setValues({...values, [stepInfo.key]: v[0]})}
                max={10} 
                step={1} 
              />
              <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                <span>Leve</span>
                <span>Moderada</span>
                <span>Intensa</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button variant="ghost" onClick={handleBack} className="flex-1 rounded-full">
            <ChevronLeft className="w-4 h-4 mr-2" /> Voltar
          </Button>
          <Button onClick={handleNext} className="flex-1 rounded-full bg-primary hover:bg-primary/90">
            {currentStep === STEPS.length - 1 ? 'Finalizar' : 'Próximo'} <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
