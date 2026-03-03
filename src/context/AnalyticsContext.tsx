'use client';

import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { Modality, ModalityAnalytics, LearningFingerprint } from '@/types/learning';

interface AnalyticsContextType {
  startTracking: (modality: Modality) => void;
  stopTracking: () => void;
  recordInteraction: (modality: Modality) => void;
  recordQuizScore: (score: number, total: number) => void;
  markCompleted: (modality: Modality) => void;
  getAnalytics: () => ModalityAnalytics[];
  getFingerprint: () => LearningFingerprint;
  resetAnalytics: () => void;
  currentModality: Modality | null;
}

const AnalyticsContext = createContext<AnalyticsContextType | null>(null);

const initialAnalytics: Record<Modality, ModalityAnalytics> = {
  reading: { modality: 'reading', timeSpent: 0, interactions: 0, completed: false },
  flashcards: { modality: 'flashcards', timeSpent: 0, interactions: 0, completed: false },
  quiz: { modality: 'quiz', timeSpent: 0, interactions: 0, score: 0, completed: false },
  mindmap: { modality: 'mindmap', timeSpent: 0, interactions: 0, completed: false },
};

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [analytics, setAnalytics] = useState<Record<Modality, ModalityAnalytics>>(initialAnalytics);
  const [currentModality, setCurrentModality] = useState<Modality | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTracking = useCallback((modality: Modality) => {
    // Stop any existing tracking
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    setCurrentModality(modality);
    startTimeRef.current = Date.now();

    // Update time every second
    timerRef.current = setInterval(() => {
      setAnalytics(prev => ({
        ...prev,
        [modality]: {
          ...prev[modality],
          timeSpent: prev[modality].timeSpent + 1
        }
      }));
    }, 1000);
  }, []);

  const stopTracking = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setCurrentModality(null);
    startTimeRef.current = null;
  }, []);

  const recordInteraction = useCallback((modality: Modality) => {
    setAnalytics(prev => ({
      ...prev,
      [modality]: {
        ...prev[modality],
        interactions: prev[modality].interactions + 1
      }
    }));
  }, []);

  const recordQuizScore = useCallback((score: number, total: number) => {
    setAnalytics(prev => ({
      ...prev,
      quiz: {
        ...prev.quiz,
        score: Math.round((score / total) * 100)
      }
    }));
  }, []);

  const markCompleted = useCallback((modality: Modality) => {
    setAnalytics(prev => ({
      ...prev,
      [modality]: {
        ...prev[modality],
        completed: true
      }
    }));
  }, []);

  const getAnalytics = useCallback(() => {
    return Object.values(analytics);
  }, [analytics]);

  const getFingerprint = useCallback((): LearningFingerprint => {
    const entries = Object.entries(analytics) as [Modality, ModalityAnalytics][];

    // Calculate engagement score for each modality
    const scores: Record<Modality, number> = {
      reading: 0,
      flashcards: 0,
      quiz: 0,
      mindmap: 0
    };

    entries.forEach(([modality, data]) => {
      let score = 0;
      score += Math.min(data.timeSpent / 60, 5) * 20; // Up to 100 points for 5+ min
      score += Math.min(data.interactions, 10) * 5; // Up to 50 points for interactions
      score += data.completed ? 25 : 0; // 25 points for completion
      if (modality === 'quiz' && data.score) {
        score += data.score * 0.25; // Up to 25 points for quiz score
      }
      scores[modality] = Math.round(score);
    });

    // Find preferred modality
    const preferred = entries.reduce((best, [modality, data]) => {
      return scores[modality] > scores[best] ? modality : best;
    }, 'reading' as Modality);

    // Generate insights
    const strengths: string[] = [];
    const recommendations: string[] = [];

    if (scores.reading > 50) strengths.push('Strong text comprehension');
    if (scores.flashcards > 50) strengths.push('Active recall proficiency');
    if (scores.quiz > 50) strengths.push('Self-assessment driven');
    if (scores.mindmap > 50) strengths.push('Visual/spatial learner');

    if (scores.reading < 20) recommendations.push('Try spending more time with reading material');
    if (scores.flashcards < 20) recommendations.push('Flashcards can boost retention by 40%');
    if (scores.quiz < 20) recommendations.push('Quizzes help identify knowledge gaps');
    if (scores.mindmap < 20) recommendations.push('Mind maps help connect concepts');

    if (strengths.length === 0) {
      strengths.push('Still discovering your learning style');
    }
    if (recommendations.length === 0) {
      recommendations.push('Great engagement across all modalities!');
    }

    return {
      preferredModality: preferred,
      modalityScores: scores,
      strengths,
      recommendations
    };
  }, [analytics]);

  const resetAnalytics = useCallback(() => {
    stopTracking();
    setAnalytics(initialAnalytics);
  }, [stopTracking]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <AnalyticsContext.Provider value={{
      startTracking,
      stopTracking,
      recordInteraction,
      recordQuizScore,
      markCompleted,
      getAnalytics,
      getFingerprint,
      resetAnalytics,
      currentModality
    }}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within AnalyticsProvider');
  }
  return context;
}
