'use client';

import { useState, useEffect } from 'react';
import { LearningContent } from '@/types/learning';
import { useAnalytics } from '@/context/AnalyticsContext';

interface Props {
  content: LearningContent;
}

export function FlashcardsView({ content }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Set<string>>(new Set());
  const { startTracking, recordInteraction, markCompleted } = useAnalytics();

  const cards = content.flashcards;
  const currentCard = cards[currentIndex];

  useEffect(() => {
    startTracking('flashcards');
  }, [startTracking]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    recordInteraction('flashcards');
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleMastered = () => {
    const newMastered = new Set(masteredCards);
    newMastered.add(currentCard.id);
    setMasteredCards(newMastered);
    recordInteraction('flashcards');

    if (newMastered.size === cards.length) {
      markCompleted('flashcards');
    }

    handleNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Card {currentIndex + 1} of {cards.length}
        </span>
        <span className="text-sm text-green-600 dark:text-green-400">
          {masteredCards.size} mastered
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full mb-8">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
          style={{ width: `${(masteredCards.size / cards.length) * 100}%` }}
        />
      </div>

      {/* Flashcard */}
      <div
        onClick={handleFlip}
        className="relative h-72 cursor-pointer perspective-1000"
      >
        <div
          className={`absolute inset-0 transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 flex items-center justify-center p-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl text-white text-xl font-medium text-center backface-hidden shadow-lg"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {currentCard.front}
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 flex items-center justify-center p-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl text-white text-lg text-center backface-hidden shadow-lg"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {currentCard.back}
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
        Click card to flip
      </p>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          ← Previous
        </button>

        <button
          onClick={handleMastered}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
        >
          ✓ Got it!
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === cards.length - 1}
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
