'use client';

import { useState } from 'react';
import { AnalyticsProvider } from '@/context/AnalyticsContext';
import { generateContent } from '@/lib/content-generator';
import { LearningContent, Modality } from '@/types/learning';
import { ReadingView } from '@/components/modalities/ReadingView';
import { FlashcardsView } from '@/components/modalities/FlashcardsView';
import { QuizView } from '@/components/modalities/QuizView';
import { MindMapView } from '@/components/modalities/MindMapView';
import { LearningFingerprint } from '@/components/LearningFingerprint';

const modalities: { id: Modality; label: string; icon: string }[] = [
  { id: 'reading', label: 'Reading', icon: '📖' },
  { id: 'flashcards', label: 'Flashcards', icon: '🎴' },
  { id: 'quiz', label: 'Quiz', icon: '❓' },
  { id: 'mindmap', label: 'Mind Map', icon: '🧠' },
];

function AppContent() {
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState<LearningContent | null>(null);
  const [activeModality, setActiveModality] = useState<Modality>('reading');
  const [showFingerprint, setShowFingerprint] = useState(false);

  const handleStartLearning = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    const generatedContent = generateContent(topic);
    setContent(generatedContent);
  };

  const renderModality = () => {
    if (!content) return null;

    switch (activeModality) {
      case 'reading':
        return <ReadingView content={content} />;
      case 'flashcards':
        return <FlashcardsView content={content} />;
      case 'quiz':
        return <QuizView content={content} />;
      case 'mindmap':
        return <MindMapView content={content} />;
      default:
        return null;
    }
  };

  if (!content) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-xl w-full text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Adaptive Learning
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Discover your optimal learning style through multiple modalities
          </p>

          <form onSubmit={handleStartLearning} className="space-y-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="What do you want to learn? (try 'photosynthesis')"
              className="w-full px-6 py-4 text-lg rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-blue-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-2xl hover:opacity-90 transition-opacity"
            >
              Start Learning →
            </button>
          </form>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {modalities.map((m) => (
              <div
                key={m.id}
                className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm"
              >
                <span className="text-3xl">{m.icon}</span>
                <p className="mt-2 font-medium text-gray-700 dark:text-gray-300">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-gray-500">
            Try the same content in different formats to discover how you learn best
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              Learning: {content.topic}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFingerprint(!showFingerprint)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                showFingerprint
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              🔬 {showFingerprint ? 'Hide' : 'Show'} Fingerprint
            </button>
            <button
              onClick={() => {
                setContent(null);
                setTopic('');
              }}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              New Topic
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <main className={`flex-1 p-8 transition-all ${showFingerprint ? 'mr-96' : ''}`}>
          {/* Modality Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {modalities.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveModality(m.id)}
                className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
                  activeModality === m.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {m.icon} {m.label}
              </button>
            ))}
          </div>

          {/* Active Modality View */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-8">
            {renderModality()}
          </div>
        </main>

        {/* Fingerprint Sidebar */}
        {showFingerprint && (
          <aside className="fixed right-0 top-[73px] bottom-0 w-96 p-4 overflow-y-auto bg-gray-100 dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
            <LearningFingerprint />
          </aside>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <AnalyticsProvider>
      <AppContent />
    </AnalyticsProvider>
  );
}
