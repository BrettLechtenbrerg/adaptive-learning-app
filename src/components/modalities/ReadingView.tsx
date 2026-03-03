'use client';

import { useEffect } from 'react';
import { LearningContent } from '@/types/learning';
import { useAnalytics } from '@/context/AnalyticsContext';

interface Props {
  content: LearningContent;
}

export function ReadingView({ content }: Props) {
  const { startTracking, recordInteraction, markCompleted } = useAnalytics();

  useEffect(() => {
    startTracking('reading');
    return () => {};
  }, [startTracking]);

  const handleScroll = () => {
    recordInteraction('reading');
  };

  const handleComplete = () => {
    markCompleted('reading');
  };

  return (
    <div className="max-w-3xl mx-auto" onScroll={handleScroll}>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        {content.reading.title}
      </h1>

      <div className="prose dark:prose-invert max-w-none">
        {content.reading.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx} className="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            {paragraph.split('**').map((part, i) =>
              i % 2 === 1 ? <strong key={i}>{part}</strong> : part
            )}
          </p>
        ))}
      </div>

      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
        <h3 className="font-semibold text-lg mb-4 text-blue-900 dark:text-blue-100">
          📌 Key Points
        </h3>
        <ul className="space-y-2">
          {content.reading.keyPoints.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2 text-blue-800 dark:text-blue-200">
              <span className="text-blue-500 mt-1">•</span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={handleComplete}
        className="mt-8 w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
      >
        ✓ Mark as Read
      </button>
    </div>
  );
}
