'use client';

import { useState, useEffect } from 'react';
import { LearningContent } from '@/types/learning';
import { useAnalytics } from '@/context/AnalyticsContext';

interface Props {
  content: LearningContent;
}

export function QuizView({ content }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const { startTracking, recordInteraction, recordQuizScore, markCompleted } = useAnalytics();

  const questions = content.quiz;
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    startTracking('quiz');
  }, [startTracking]);

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    recordInteraction('quiz');
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    setShowResult(true);
    if (selectedAnswer === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Quiz complete
      const finalScore = score + (selectedAnswer === currentQuestion.correctIndex ? 1 : 0);
      recordQuizScore(finalScore, questions.length);
      markCompleted('quiz');
      setIsComplete(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
  };

  if (isComplete) {
    const finalScore = score;
    const percentage = Math.round((finalScore / questions.length) * 100);

    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="p-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl text-white">
          <h2 className="text-3xl font-bold mb-4">Quiz Complete! 🎉</h2>
          <div className="text-6xl font-bold mb-2">{percentage}%</div>
          <p className="text-xl opacity-90">
            You got {finalScore} out of {questions.length} correct
          </p>
        </div>

        <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-xl">
          <h3 className="font-semibold mb-2">
            {percentage >= 80 ? '🌟 Excellent!' : percentage >= 60 ? '👍 Good job!' : '📚 Keep learning!'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {percentage >= 80
              ? 'You have a strong grasp of this topic!'
              : percentage >= 60
              ? 'You\'re on the right track. Review the flashcards to strengthen weak areas.'
              : 'Try the reading material and flashcards to reinforce these concepts.'}
          </p>
        </div>

        <button
          onClick={handleRetry}
          className="mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
          Score: {score}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full mb-8">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {currentQuestion.question}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {currentQuestion.options.map((option, idx) => {
          let bgClass = 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700';

          if (showResult) {
            if (idx === currentQuestion.correctIndex) {
              bgClass = 'bg-green-100 dark:bg-green-900/30 border-green-500';
            } else if (idx === selectedAnswer && idx !== currentQuestion.correctIndex) {
              bgClass = 'bg-red-100 dark:bg-red-900/30 border-red-500';
            }
          } else if (idx === selectedAnswer) {
            bgClass = 'bg-blue-100 dark:bg-blue-900/30 border-blue-500';
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={showResult}
              className={`w-full p-4 text-left rounded-xl border-2 transition-all ${bgClass} hover:border-blue-400 disabled:cursor-default`}
            >
              <span className="font-medium mr-3 text-gray-500">
                {String.fromCharCode(65 + idx)}.
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showResult && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <p className="text-blue-800 dark:text-blue-200">
            <strong>Explanation:</strong> {currentQuestion.explanation}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="mt-8 flex justify-end gap-4">
        {!showResult ? (
          <button
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
          >
            {currentIndex < questions.length - 1 ? 'Next Question →' : 'See Results'}
          </button>
        )}
      </div>
    </div>
  );
}
