'use client';

import { useAnalytics } from '@/context/AnalyticsContext';
import { Modality } from '@/types/learning';

const modalityLabels: Record<Modality, string> = {
  reading: '📖 Reading',
  flashcards: '🎴 Flashcards',
  quiz: '❓ Quiz',
  mindmap: '🧠 Mind Map',
};

const modalityColors: Record<Modality, string> = {
  reading: 'bg-blue-500',
  flashcards: 'bg-purple-500',
  quiz: 'bg-green-500',
  mindmap: 'bg-orange-500',
};

export function LearningFingerprint() {
  const { getAnalytics, getFingerprint } = useAnalytics();

  const analytics = getAnalytics();
  const fingerprint = getFingerprint();

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const maxScore = Math.max(...Object.values(fingerprint.modalityScores), 1);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 max-w-md">
      <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
        <span>🔬</span> Your Learning Fingerprint
      </h2>

      {/* Preferred Modality */}
      <div className="mb-6 p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white">
        <p className="text-sm opacity-90">Preferred Learning Style</p>
        <p className="text-2xl font-bold mt-1">
          {modalityLabels[fingerprint.preferredModality]}
        </p>
      </div>

      {/* Score Bars */}
      <div className="space-y-4 mb-6">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300">
          Engagement by Modality
        </h3>
        {Object.entries(fingerprint.modalityScores).map(([modality, score]) => (
          <div key={modality}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">
                {modalityLabels[modality as Modality]}
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {score}
              </span>
            </div>
            <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${modalityColors[modality as Modality]} transition-all duration-500`}
                style={{ width: `${(score / maxScore) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Details */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {analytics.map((item) => (
          <div
            key={item.modality}
            className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {modalityLabels[item.modality]}
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {formatTime(item.timeSpent)}
            </p>
            <p className="text-xs text-gray-500">
              {item.interactions} interactions
              {item.completed && ' ✓'}
            </p>
          </div>
        ))}
      </div>

      {/* Strengths */}
      <div className="mb-4">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
          💪 Strengths
        </h3>
        <div className="flex flex-wrap gap-2">
          {fingerprint.strengths.map((strength, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm"
            >
              {strength}
            </span>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
          💡 Recommendations
        </h3>
        <ul className="space-y-1">
          {fingerprint.recommendations.map((rec, idx) => (
            <li
              key={idx}
              className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
            >
              <span className="text-blue-500">→</span>
              {rec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
