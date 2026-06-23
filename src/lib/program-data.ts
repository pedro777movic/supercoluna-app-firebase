import { DayPlan } from './types';

export const PROGRAM_DAYS: DayPlan[] = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  completed: false,
  exercises: [
    {
      id: `d${i + 1}-e1`,
      title: 'Respiração Diafragmática',
      description: 'Foque na expansão da caixa torácica e relaxamento lombar.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      completed: false,
    },
    {
      id: `d${i + 1}-e2`,
      title: 'Mobilidade de Quadril',
      description: 'Movimentos suaves para soltar a articulação coxofemoral.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      completed: false,
    },
    {
      id: `d${i + 1}-e3`,
      title: 'Ativação de Core Profundo',
      description: 'Estabilização inicial para proteção da coluna.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      completed: false,
    },
  ],
}));

export const BONUS_ROUTINES = [
  {
    id: 'b1',
    title: 'Alongamentos para Escritório',
    description: 'Série rápida para fazer sentado durante o trabalho.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'b2',
    title: 'Alongamentos para Motoristas',
    description: 'Ideal para longas viagens ou trânsito intenso.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'b3',
    title: 'Rotina Matinal',
    description: 'Comece o dia sem rigidez.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'b4',
    title: 'Rotina Noturna',
    description: 'Prepare seu corpo para um sono reparador.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
];
