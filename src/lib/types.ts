export type Assessment = {
  painLevel: number;
  morningPain: number;
  sittingPain: number;
  walkingPain: number;
  morningStiffness: number;
  difficultyBending: number;
  date?: string;
};

export type CheckIn = {
  date: string;
  lumbarStatus: 'Muito melhor' | 'Melhor' | 'Igual' | 'Pior' | 'Muito pior';
};

export type Exercise = {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  completed: boolean;
};

export type DayPlan = {
  day: number;
  exercises: Exercise[];
  completed: boolean;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
};

export type UserProfile = {
  name: string;
  email: string;
  streak: number;
  totalExercises: number;
  completedDays: number[];
  initialAssessment?: Assessment;
  history: {
    assessments: Assessment[];
    checkIns: CheckIn[];
  };
};
