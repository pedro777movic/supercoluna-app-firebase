import { DayPlan } from './types';

// 15 vídeos únicos para os 5 dias originais
const EXERCISE_VIDEOS = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 1 - Ex 1
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 1 - Ex 2
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 1 - Ex 3
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 2 - Ex 1
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 2 - Ex 2
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 2 - Ex 3
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 3 - Ex 1
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 3 - Ex 2
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 3 - Ex 3
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 4 - Ex 1
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 4 - Ex 2
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 4 - Ex 3
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 5 - Ex 1
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 5 - Ex 2
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 5 - Ex 3
];

const MOTIVATIONAL_MESSAGES = [
  "Seu futuro agradece pelos cuidados de hoje.",
  "Movimento é um investimento na sua qualidade de vida.",
  "Pequenos passos geram grandes mudanças.",
  "Continue avançando um dia de cada vez.",
  "Sua coluna merece esse cuidado especial.",
  "A consistência é a chave para o alívio.",
  "Hoje é um ótimo dia para se sentir melhor.",
  "Respeite o tempo do seu corpo.",
  "A mobilidade é a sua liberdade.",
  "Fortalecer a base é proteger o seu centro."
];

const EDUCATIONAL_VIDEOS = [
  { title: 'Por que sentimos dor lombar?', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { title: 'Hábitos que prejudicam sua coluna', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { title: 'Como proteger sua lombar no dia a dia', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

const generateExercisesForDay = (day: number) => {
  // A cada 5 dias, o ciclo reinicia (Dias 1-5, 6-10, etc.)
  const cycleDay = ((day - 1) % 5) + 1;
  const startIndex = (cycleDay - 1) * 3;

  const titles = [
    ['Respiração Diafragmática', 'Mobilidade de Quadril', 'Gato-Camelo'],
    ['Ativação do Core', 'Ponte Glútea', 'Pássaro-Cão'],
    ['Alongamento Cervical', 'Rotação de Tronco', 'Postura do Cavaleiro'],
    ['Liberação Miofascial', 'Fortalecimento Eretores', 'Equilíbrio Unipodal'],
    ['Mobilidade Torácica', 'Agachamento Seguro', 'Caminhada Consciente']
  ];

  const descriptions = [
    ['Foque na expansão lateral das costelas.', 'Solte a articulação para reduzir sobrecarga.', 'Movimente vértebra por vértebra suavemente.'],
    ['Pressione o umbigo em direção à coluna.', 'Fortaleça a base que sustenta sua lombar.', 'Mantenha o equilíbrio e a coluna neutra.'],
    ['Relaxe a tensão acumulada nos ombros.', 'Ganhe amplitude de movimento com segurança.', 'Alongue os flexores do quadril.'],
    ['Use uma bolinha para soltar pontos de tensão.', 'Sustente o tronco com a força da coluna.', 'Estabilize seu centro de gravidade.'],
    ['Melhore a postura da parte superior.', 'Aprenda a sentar e levantar sem dor.', 'Integre o movimento ao seu dia a dia.']
  ];

  const currentTitles = titles[cycleDay - 1];
  const currentDescs = descriptions[cycleDay - 1];

  return [
    { id: `d${day}-e1`, title: currentTitles[0], description: currentDescs[0], videoUrl: EXERCISE_VIDEOS[startIndex], completed: false, duration: '3 min', intensity: 'Leve' as const },
    { id: `d${day}-e2`, title: currentTitles[1], description: currentDescs[1], videoUrl: EXERCISE_VIDEOS[startIndex + 1], completed: false, duration: '5 min', intensity: 'Leve' as const },
    { id: `d${day}-e3`, title: currentTitles[2], description: currentDescs[2], videoUrl: EXERCISE_VIDEOS[startIndex + 2], completed: false, duration: '4 min', intensity: 'Leve' as const },
  ];
};

export const PROGRAM_DAYS: DayPlan[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const phase = day <= 10 ? 'Mobilidade e Alívio' : day <= 20 ? 'Fortalecimento' : 'Manutenção';
  
  return {
    day,
    title: `Dia ${day} - ${phase}`,
    objective: day <= 10 ? 'Preparar seu corpo para se movimentar melhor.' : day <= 20 ? 'Fortalecer a musculatura de proteção.' : 'Consolidar novos hábitos saudáveis.',
    completed: false,
    exercises: generateExercisesForDay(day),
    motivationalMessage: MOTIVATIONAL_MESSAGES[i % MOTIVATIONAL_MESSAGES.length],
  };
});

export const BONUS_ROUTINES = [
  { id: 'b1', title: 'Alongamentos para Escritório', description: 'Série rápida para fazer sentado durante o trabalho.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b2', title: 'Alongamentos para Motoristas', description: 'Foco na descompressão lombar para longas viagens.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b3', title: 'Alongamentos para Quem Trabalha Sentado', description: 'Compensação postural para evitar o encurtamento.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b4', title: 'Rotina Matinal', description: '5 minutos para despertar o corpo sem travamentos.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b5', title: 'Rotina Noturna', description: 'Prepare sua coluna para um sono reparador.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

export const EDUCATIONAL_CONTENT = EDUCATIONAL_VIDEOS;
export const CHECKIN_FEEDBACK = {
  'Muito melhor': "Excelente. Seu corpo está respondendo de forma magnífica!",
  'Melhor': "Ótimo progresso. Continue seguindo o plano.",
  'Igual': "Persistência é fundamental. O corpo precisa de repetição.",
  'Pior': "Observe seus movimentos e mantenha o conforto.",
  'Muito pior': "Reduza a intensidade e procure orientação se necessário.",
};
export const MOTIVATIONAL_QUOTES = MOTIVATIONAL_MESSAGES;
