
"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UserProfile, Assessment, CheckIn, DayPlan, CheckInStatus } from '@/lib/types';
import { PROGRAM_DAYS, CHECKIN_FEEDBACK, MOTIVATIONAL_QUOTES } from '@/lib/program-data';

const STORAGE_KEY = 'super_coluna_state_v3';
const AUTH_KEY = 'super_coluna_auth';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Usuário Super',
  email: 'super@coluna.com',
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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const auth = localStorage.getItem(AUTH_KEY);
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.profile) setProfile(parsed.profile);
        if (parsed.days) setDays(parsed.days);
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
    
    setIsLoaded(true);
    // Definimos a frase apenas no cliente para evitar erros de hidratação
    setCurrentQuote(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, days }));
    }
  }, [profile, days, isLoaded]);

  const login = (email: string, pass: string): boolean => {
    if (email === 'super@coluna.com' && pass === 'SUPERCOLUNA1') {
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
    router.push('/login');
  };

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

  const addCheckIn = (status: CheckInStatus) => {
    const checkIn: CheckIn = {
      date: new Date().toISOString(),
      lumbarStatus: status
    };
    
    setProfile(prev => ({
      ...prev,
      history: {
        ...prev.history,
        checkIns: [...prev.history.checkIns, checkIn]
      }
    }));
    
    return CHECKIN_FEEDBACK[status];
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

      const justCompletedEx = !wasCompleted;
      
      const allDone = day.exercises.every(e => e.completed);
      const dayBecameCompleted = allDone && !day.completed;
      
      day.completed = allDone;
      newDays[dayIdx] = day;

      if (justCompletedEx) {
        setProfile(p => ({
          ...p,
          totalExercises: p.totalExercises + 1,
          completedDays: dayBecameCompleted ? Array.from(new Set([...p.completedDays, dayNum])) : p.completedDays,
          streak: dayBecameCompleted ? p.streak + 1 : p.streak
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
    isAuthenticated,
    login,
    logout,
    updateAssessment,
    addCheckIn,
    toggleExercise,
    progressPercentage,
    currentQuote
  };
}
