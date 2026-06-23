import { DayPlan } from './types';

const VIDEOS = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 1: Respiração
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 2: Mobilidade Quadril
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 3: Ativação Core
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 4: Alongamento Gato-Camelo
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 5: Ponte Glútea
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 6: Pássaro-Cão
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 7: Rotação de Tronco
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 8: Liberação Miofascial
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 9: Fortalecimento Eretores
  'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder 10: Postura Ativa
];

const generateExercises = (day: number) => {
  if (day <= 10) {
    // Fase 1: Mobilidade e Alívio
    return [
      { id: `d${day}-e1`, title: 'Respiração Diafragmática', description: 'Foque na expansão lateral das costelas para relaxar a tensão lombar.', videoUrl: VIDEOS[0], completed: false, duration: '3 min', intensity: 'Leve' as const },
      { id: `d${day}-e2`, title: 'Mobilidade de Quadril', description: 'Solte a articulação para reduzir a sobrecarga na coluna.', videoUrl: VIDEOS[1], completed: false, duration: '5 min', intensity: 'Leve' as const },
      { id: `d${day}-e3`, title: 'Gato-Camelo Suave', description: 'Movimente vértebra por vértebra, respeitando seu limite de dor.', videoUrl: VIDEOS[3], completed: false, duration: '4 min', intensity: 'Leve' as const },
    ];
  } else if (day <= 20) {
    // Fase 2: Fortalecimento e Estabilidade
    return [
      { id: `d${day}-e1`, title: 'Ativação do Transverso', description: 'Pressione levemente o umbigo em direção à coluna sem prender o fôlego.', videoUrl: VIDEOS[2], completed: false, duration: '4 min', intensity: 'Moderada' as const },
      { id: `d${day}-e2`, title: 'Ponte Glútea Estática', description: 'Fortaleça a base que sustenta sua coluna.', videoUrl: VIDEOS[4], completed: false, duration: '5 min', intensity: 'Moderada' as const },
      { id: `d${day}-e3`, title: 'Pássaro-Cão Inicial', description: 'Mantenha o equilíbrio e a coluna neutra.', videoUrl: VIDEOS[5], completed: false, duration: '4 min', intensity: 'Moderada' as const },
    ];
  } else {
    // Fase 3: Proteção e Manutenção
    return [
      { id: `d${day}-e1`, title: 'Rotação de Tronco Controlada', description: 'Ganhe amplitude de movimento com segurança.', videoUrl: VIDEOS[6], completed: false, duration: '5 min', intensity: 'Moderada' as const },
      { id: `d${day}-e2`, title: 'Ponte com Elevação de Perna', description: 'Desafie sua estabilidade central.', videoUrl: VIDEOS[4], completed: false, duration: '6 min', intensity: 'Intensa' as const },
      { id: `d${day}-e3`, title: 'Postura do Cavaleiro', description: 'Alongue os flexores do quadril para proteger a lombar.', videoUrl: VIDEOS[9], completed: false, duration: '4 min', intensity: 'Moderada' as const },
    ];
  }
};

const getObjective = (day: number) => {
  if (day <= 10) return 'Começar a recuperar mobilidade e aliviar tensões.';
  if (day <= 20) return 'Fortalecer a musculatura que protege sua lombar.';
  return 'Transformar os ganhos em um novo hábito de proteção.';
};

const getTitle = (day: number) => {
  if (day <= 10) return `Despertar da Coluna - Dia ${day}`;
  if (day <= 20) return `Fortalecimento Seguro - Dia ${day}`;
  return `Resiliência e Hábito - Dia ${day}`;
};

const MOTIVATIONAL_MESSAGES = [
  "Grandes transformações começam com pequenos movimentos.",
  "Seu futuro agradece pelos cuidados de hoje.",
  "Movimento é um investimento na sua qualidade de vida.",
  "Pequenos passos geram grandes mudanças.",
  "Sua coluna merece esse cuidado especial.",
  "A consistência é a chave para o alívio duradouro.",
  "Hoje é um ótimo dia para se sentir melhor.",
  "Respeite o tempo do seu corpo.",
  "Cada exercício é um tijolo na construção da sua saúde.",
  "Você está no caminho certo para uma vida sem dor.",
  "A mobilidade é liberdade.",
  "Sinta a diferença de um corpo que se movimenta com consciência.",
  "Fortalecer a base é proteger o seu centro.",
  "Um minuto de exercício é melhor que nenhum.",
  "Sua saúde é sua maior riqueza.",
  "Respire fundo e sinta sua coluna relaxar.",
  "O progresso não é linear, mas a persistência compensa.",
  "Mantenha o foco na sua evolução.",
  "Sua jornada de recuperação é única.",
  "Celebre cada dia de programa concluído.",
  "O hábito de se cuidar transforma a vida.",
  "Sua postura reflete sua saúde interna.",
  "Movimente-se por prazer, não por obrigação.",
  "A dor não define quem você é.",
  "Amanhã você será mais forte do que hoje.",
  "Ouça os sinais do seu corpo.",
  "A recuperação é uma maratona, não um sprint.",
  "Seja gentil consigo mesmo hoje.",
  "O conforto começa na consciência corporal.",
  "Proteja sua coluna, ela é seu suporte.",
  "Viver bem começa com movimentar-se bem.",
  "A disciplina hoje é o alívio de amanhã.",
  "Transforme seu desconforto em força.",
  "Você é capaz de superar esse desafio.",
  "Acredite no processo de cura do seu corpo.",
  "Cada dia é uma nova oportunidade de melhora.",
  "Seu corpo é sua casa, cuide bem dele.",
  "A leveza vem com a prática constante.",
  "Fortalecimento é segurança.",
  "O equilíbrio é a meta, o movimento é o caminho.",
  "Menos tensão, mais vida.",
  "Sinta-se seguro em cada movimento.",
  "A saúde da coluna é a base da juventude.",
  "Mova-se para se sentir vivo.",
  "Seu progresso é visível nos pequenos detalhes.",
  "A gratidão pelo corpo gera saúde.",
  "Persista, os resultados virão.",
  "O Super Coluna é seu guia, você é o herói.",
  "Continue avançando um dia de cada vez.",
  "Parabéns por priorizar você hoje."
];

export const PROGRAM_DAYS: DayPlan[] = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  title: getTitle(i + 1),
  objective: getObjective(i + 1),
  completed: false,
  exercises: generateExercises(i + 1),
  motivationalMessage: MOTIVATIONAL_MESSAGES[i % MOTIVATIONAL_MESSAGES.length],
}));

export const BONUS_ROUTINES = [
  {
    id: 'b1',
    title: 'Alongamentos para Escritório',
    description: 'Série rápida para fazer sentado. Ideal para quem passa mais de 4h em frente ao computador.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'b2',
    title: 'Alongamentos para Motoristas',
    description: 'Foco na descompressão lombar e relaxamento cervical para longas viagens.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'b3',
    title: 'Rotina Matinal de Ativação',
    description: 'Comece o dia sem aquela sensação de travamento. 5 minutos para despertar.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'b4',
    title: 'Rotina Noturna de Relaxamento',
    description: 'Prepare sua coluna para um sono reparador, diminuindo a rigidez noturna.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'b5',
    title: 'Postura Sentada Ergonômica',
    description: 'Aprenda a organizar seu corpo enquanto trabalha para evitar dores.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
];

export const CHECKIN_FEEDBACK = {
  'Muito melhor': "Excelente. Seu corpo está respondendo de forma magnífica ao programa!",
  'Melhor': "Ótimo progresso. Continue seguindo o plano com dedicação.",
  'Igual': "Persistência é fundamental. O corpo precisa de repetição para consolidar as mudanças.",
  'Pior': "Observe seus movimentos e mantenha os exercícios sempre dentro do seu limite de conforto.",
  'Muito pior': "Considere reduzir a intensidade e procurar orientação profissional se os sintomas persistirem.",
};

export const MOTIVATIONAL_QUOTES = MOTIVATIONAL_MESSAGES;
