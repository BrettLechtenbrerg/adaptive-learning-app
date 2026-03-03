// Core types for the Adaptive Learning System

export type Modality = 'reading' | 'flashcards' | 'quiz' | 'mindmap';

export interface LearningContent {
  topic: string;
  reading: {
    title: string;
    content: string;
    keyPoints: string[];
  };
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  mindmap: MindMapNode;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MindMapNode {
  id: string;
  label: string;
  children?: MindMapNode[];
}

export interface ModalityAnalytics {
  modality: Modality;
  timeSpent: number; // seconds
  interactions: number;
  score?: number; // for quiz
  completed: boolean;
}

export interface LearningSession {
  topic: string;
  startTime: Date;
  analytics: ModalityAnalytics[];
}

export interface LearningFingerprint {
  preferredModality: Modality;
  modalityScores: Record<Modality, number>;
  strengths: string[];
  recommendations: string[];
}
