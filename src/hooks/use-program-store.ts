"use client"

import { useState, useEffect } from 'react';
import { UserProfile, Assessment, CheckIn, DayPlan } from '@/lib/types';
import { PROGRAM_DAYS } from '@/lib/program-data';

const STORAGE_KEY = 'super_coluna_state';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Usuário',
  email: 'usuario@exemplo.com',
  streak: 0,
  totalExercises: 0,
  completedDays: [],
  history: {
    assessments: [],
    checkIns: [],
  },
};

export function useProgramStore() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [days, setDays] = useState<DayPlan[]>(PROGRAM_DAYS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed.profile);
        setDays(parsed.days);
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, days }));
    }
  }, [profile, days, isLoaded]);

  const updateAssessment = (assessment: Assessment) => {
    const now = new Date().toISOString();
    const newAssessment = { ...assessment, date: now };
    
    setProfile(prev => ({
      ...prev,
      initialAssessment: prev.initialAssessment || newAssessment,
      history: {
        ...prev.history,
        assessments: [...prev.history.assessments, newAssessment]
      }
    }));
  };

  const addCheckIn = (checkIn: CheckIn) => {
    setProfile(prev => ({
      ...prev,
      history: {
        ...prev.history,
        checkIns: [...prev.history.checkIns, checkIn]
      }
    }));
  };

  const toggleExercise = (dayNum: number, exerciseId: string) => {
    setDays(prev => {
      const newDays = [...prev];
      const dayIdx = newDays.findIndex(d => d.day === dayNum);
      if (dayIdx === -1) return prev;

      const day = { ...newDays[dayIdx] };
      const exIdx = day.exercises.findIndex(e => e.id === exerciseId);
      if (exIdx === -1) return prev;

      const wasCompleted = day.exercises[exIdx].completed;
      day.exercises[exIdx].completed = !wasCompleted;

      // Check if all exercises in day are done
      day.completed = day.exercises.every(e => e.completed);
      
      newDays[dayIdx] = day;

      // Update profile stats if it became completed
      if (day.completed && !profile.completedDays.includes(dayNum)) {
        setProfile(p => ({
          ...p,
          completedDays: [...p.completedDays, dayNum],
          totalExercises: p.totalExercises + 1,
          streak: p.streak + 1
        }));
      }

      return newDays;
    });
  };

  const progressPercentage = Math.round((profile.completedDays.length / 30) * 100);

  return {
    profile,
    days,
    isLoaded,
    updateAssessment,
    addCheckIn,
    toggleExercise,
    progressPercentage
  };
}
