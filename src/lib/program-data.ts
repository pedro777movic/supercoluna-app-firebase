import { DayPlan } from './types';

// 15 vídeos para o ciclo de 5 dias (3 exercícios por dia)
const EXERCISE_VIDEOS = [
  'https://www.youtube.com/embed/ZLGFXLunQc0', // Dia 1 - Ex 1
  'https://www.youtube.com/embed/cIjmg-4MnWo', // Dia 1 - Ex 2
  'https://www.youtube.com/embed/kiEmbhvv7Fo', // Dia 1 - Ex 3
  'https://www.youtube.com/embed/kPaLYolpN7w', // Dia 2 - Ex 1
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 2 - Ex 2 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 2 - Ex 3 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 3 - Ex 1 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 3 - Ex 2 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 3 - Ex 3 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 4 - Ex 1 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 4 - Ex 2 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 4 - Ex 3 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 5 - Ex 1 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 5 - Ex 2 (Placeholder)
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Dia 5 - Ex 3 (Placeholder)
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
  "Fortalecer a base é proteger o seu centro.",
  "Sua jornada de 30 dias é um ato de amor próprio.",
  "Cada exercício concluído é uma vitória para sua saúde.",
  "A dor não define você, seu movimento sim.",
  "Sinta a liberdade de uma coluna saudável.",
  "A disciplina hoje é o alívio de amanhã.",
  "Você está construindo uma versão mais forte de si mesmo.",
  "Mantenha o foco, sua coluna agradece.",
  "O progresso é silencioso, mas transformador.",
  "Sua postura reflete sua confiança.",
  "Respire fundo e sinta o alívio em cada vértebra.",
  "Não pare agora, você está evoluindo.",
  "A constância vence o cansaço.",
  "Cuide da sua estrutura para sustentar seus sonhos.",
  "Um corpo em movimento permanece saudável.",
  "Sua dedicação é inspiradora.",
  "A qualidade do seu sono começa no seu movimento diário.",
  "Sinta a leveza de se movimentar sem medo.",
  "Você é capaz de superar qualquer desconforto.",
  "Faltam poucos dias para consolidar seu novo hábito.",
  "Parabéns por chegar até aqui, você é um campeão!"
];

const EDUCATIONAL_VIDEOS = [
  { title: 'Por que sentimos dor lombar?', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { title: 'Hábitos que prejudicam sua coluna', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { title: 'Como proteger sua lombar no dia a dia', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

const generateExercisesForDay = (day: number) => {
  // Ciclo de 5 dias: Dias 1-5, 6-10, 11-15, etc.
  const cycleDay = ((day - 1) % 5) + 1;
  const startIndex = (cycleDay - 1) * 3;

  const titles = [
    ['Descompressão Lombar', 'Mobilidade Pélvica', 'Respiração Diafragmática'],
    ['Ativação de Transverso', 'Ponte Glútea', 'Mobilidade de Quadril'],
    ['Alongamento de Isquiotibiais', 'Gato-Camelo', 'Rotação Torácica'],
    ['Fortalecimento de Paravertebrais', 'Estabilização de Core', 'Pássaro-Cão'],
    ['Agachamento Funcional', 'Postura do Cavaleiro', 'Integração Postural']
  ];

  const descriptions = [
    ['Alivie a pressão nos discos intervertebrais.', 'Solte a pelve para liberar a tensão lombar.', 'Use o diafragma para estabilizar o tronco.'],
    ['Acione a musculatura profunda de proteção.', 'Fortaleça os glúteos para suporte da coluna.', 'Aumente a amplitude sem forçar as costas.'],
    ['Reduza a tensão posterior que puxa a lombar.', 'Movimente as vértebras com fluidez e suavidade.', 'Melhore a mobilidade da coluna média.'],
    ['Dê sustentação à sua estrutura óssea.', 'Mantenha o centro do corpo firme e seguro.', 'Trabalhe o equilíbrio e a força cruzada.'],
    ['Aprenda a sentar e levantar com proteção.', 'Alongue os flexores do quadril encurtados.', 'Aplique o que aprendeu em pé com segurança.']
  ];

  const currentTitles = titles[cycleDay - 1];
  const currentDescs = descriptions[cycleDay - 1];

  return [
    { id: `d${day}-e1`, title: currentTitles[0], description: currentDescs[0], videoUrl: EXERCISE_VIDEOS[startIndex], completed: false, duration: '2 min', intensity: 'Leve' as const },
    { id: `d${day}-e2`, title: currentTitles[1], description: currentDescs[1], videoUrl: EXERCISE_VIDEOS[startIndex + 1], completed: false, duration: '3 min', intensity: 'Leve' as const },
    { id: `d${day}-e3`, title: currentTitles[2], description: currentDescs[2], videoUrl: EXERCISE_VIDEOS[startIndex + 2], completed: false, duration: '2 min', intensity: 'Leve' as const },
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
  { id: 'b1', title: 'Alongamentos para Escritório', description: 'Série rápida para fazer sentado durante o trabalho para aliviar a compressão.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b2', title: 'Alongamentos para Motoristas', description: 'Foco na descompressão lombar para quem passa horas dirigindo.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b3', title: 'Home Office Saudável', description: 'Compensação postural para evitar dores causadas pela má postura ao sentar.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b4', title: 'Rotina Matinal de Alívio', description: '5 minutos para despertar o corpo sem travamentos matinais.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'b5', title: 'Rotina Noturna de Relaxamento', description: 'Prepare sua coluna e mente para um sono reparador e sem dor.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

export const EDUCATIONAL_CONTENT = EDUCATIONAL_VIDEOS;

export const CHECKIN_FEEDBACK = {
  'Muito melhor': "Excelente. Seu corpo está respondendo de forma magnífica ao programa!",
  'Melhor': "Ótimo progresso. Continue seguindo o plano com consistência.",
  'Igual': "Persistência é fundamental. O corpo precisa de repetição para mudar.",
  'Pior': "Respeite seus limites hoje. Mantenha os movimentos leves e confortáveis.",
  'Muito pior': "Reduza a intensidade, foque na respiração e procure orientação se necessário.",
};

export const MOTIVATIONAL_QUOTES = MOTIVATIONAL_MESSAGES;
