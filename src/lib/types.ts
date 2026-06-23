export type Assessment = {
  painLevel: number;
  morningPain: number;
  sittingPain: number;
  walkingPain: number;
  morningStiffness: number;
  difficultyBending: number;
  lockingSensation: number;
  generalMobility: number;
  date?: string;
};

export type CheckInStatus = 'Muito melhor' | 'Melhor' | 'Igual' | 'Pior' | 'Muito pior';

export type CheckIn = {
  date: string;
  lumbarStatus: CheckInStatus;
};

export type Exercise = {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  completed: boolean;
  duration?: string;
  intensity?: 'Leve' | 'Moderada' | 'Intensa';
};

export type DayPlan = {
  day: number;
  title: string;
  objective: string;
  exercises: Exercise[];
  completed: boolean;
  motivationalMessage: string;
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
