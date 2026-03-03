// Mock content generator for POC
// In production, this would call Claude API

import { LearningContent, Flashcard, QuizQuestion, MindMapNode } from '@/types/learning';

// Sample topics with pre-generated content for demo
const sampleContent: Record<string, LearningContent> = {
  'photosynthesis': {
    topic: 'Photosynthesis',
    reading: {
      title: 'Understanding Photosynthesis',
      content: `Photosynthesis is the process by which plants, algae, and some bacteria convert light energy into chemical energy stored in glucose. This remarkable process is fundamental to life on Earth, producing the oxygen we breathe and forming the base of most food chains.

The process occurs primarily in the chloroplasts of plant cells, specifically within structures called thylakoids. The green pigment chlorophyll captures light energy, initiating a series of chemical reactions.

Photosynthesis can be summarized by this equation:
6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂

The process has two main stages:
1. **Light-dependent reactions** - Occur in the thylakoid membranes, converting light to ATP and NADPH
2. **Light-independent reactions (Calvin Cycle)** - Occur in the stroma, using ATP and NADPH to fix CO₂ into glucose`,
      keyPoints: [
        'Converts light energy to chemical energy',
        'Produces oxygen as a byproduct',
        'Occurs in chloroplasts',
        'Two stages: light-dependent and Calvin Cycle',
        'Essential for life on Earth'
      ]
    },
    flashcards: [
      { id: '1', front: 'What is photosynthesis?', back: 'The process by which plants convert light energy into chemical energy (glucose)' },
      { id: '2', front: 'Where does photosynthesis occur?', back: 'In the chloroplasts of plant cells' },
      { id: '3', front: 'What is the green pigment that captures light?', back: 'Chlorophyll' },
      { id: '4', front: 'What are the products of photosynthesis?', back: 'Glucose (C₆H₁₂O₆) and Oxygen (O₂)' },
      { id: '5', front: 'What are the two stages of photosynthesis?', back: 'Light-dependent reactions and the Calvin Cycle (light-independent)' },
    ],
    quiz: [
      {
        id: '1',
        question: 'Which organelle is responsible for photosynthesis?',
        options: ['Mitochondria', 'Chloroplast', 'Nucleus', 'Ribosome'],
        correctIndex: 1,
        explanation: 'Chloroplasts contain chlorophyll and are the site of photosynthesis in plant cells.'
      },
      {
        id: '2',
        question: 'What gas is released as a byproduct of photosynthesis?',
        options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
        correctIndex: 2,
        explanation: 'Oxygen is released when water molecules are split during the light-dependent reactions.'
      },
      {
        id: '3',
        question: 'The Calvin Cycle is also known as:',
        options: ['Light reactions', 'Dark reactions', 'Krebs cycle', 'Electron transport'],
        correctIndex: 1,
        explanation: 'The Calvin Cycle is called dark reactions or light-independent reactions because it doesn\'t directly require light.'
      },
    ],
    mindmap: {
      id: 'root',
      label: 'Photosynthesis',
      children: [
        {
          id: 'inputs',
          label: 'Inputs',
          children: [
            { id: 'light', label: 'Sunlight' },
            { id: 'co2', label: 'CO₂' },
            { id: 'water', label: 'H₂O' },
          ]
        },
        {
          id: 'location',
          label: 'Location',
          children: [
            { id: 'chloroplast', label: 'Chloroplast' },
            { id: 'thylakoid', label: 'Thylakoid' },
            { id: 'stroma', label: 'Stroma' },
          ]
        },
        {
          id: 'stages',
          label: 'Stages',
          children: [
            { id: 'light-dep', label: 'Light Reactions' },
            { id: 'calvin', label: 'Calvin Cycle' },
          ]
        },
        {
          id: 'outputs',
          label: 'Outputs',
          children: [
            { id: 'glucose', label: 'Glucose' },
            { id: 'oxygen', label: 'Oxygen' },
          ]
        },
      ]
    }
  }
};

// Generate content for any topic (uses sample for demo, would use AI in production)
export function generateContent(topic: string): LearningContent {
  const normalizedTopic = topic.toLowerCase().trim();

  // Return pre-made content if available
  if (sampleContent[normalizedTopic]) {
    return sampleContent[normalizedTopic];
  }

  // Generate dynamic content for any topic (simplified for POC)
  return generateDynamicContent(topic);
}

function generateDynamicContent(topic: string): LearningContent {
  const capitalizedTopic = topic.charAt(0).toUpperCase() + topic.slice(1);

  return {
    topic: capitalizedTopic,
    reading: {
      title: `Understanding ${capitalizedTopic}`,
      content: `Welcome to your learning journey about **${capitalizedTopic}**!

This is a proof-of-concept demonstration. In the full version, Claude AI would generate comprehensive, accurate content about "${capitalizedTopic}" tailored to your learning level.

The content would include:
- Clear explanations of core concepts
- Real-world examples and applications
- Historical context and recent developments
- Common misconceptions addressed

For now, explore the different learning modalities to see how the adaptive system works!`,
      keyPoints: [
        `Core concept 1 about ${capitalizedTopic}`,
        `Core concept 2 about ${capitalizedTopic}`,
        `Core concept 3 about ${capitalizedTopic}`,
        `Real-world application of ${capitalizedTopic}`,
        `Why ${capitalizedTopic} matters`
      ]
    },
    flashcards: [
      { id: '1', front: `What is ${capitalizedTopic}?`, back: `A key concept that would be AI-generated with accurate information about ${capitalizedTopic}.` },
      { id: '2', front: `Why is ${capitalizedTopic} important?`, back: `AI would explain the significance and applications of ${capitalizedTopic}.` },
      { id: '3', front: `Key principle of ${capitalizedTopic}?`, back: `The fundamental principle would be clearly explained here.` },
    ],
    quiz: [
      {
        id: '1',
        question: `Which of the following best describes ${capitalizedTopic}?`,
        options: ['Option A (correct in real version)', 'Option B', 'Option C', 'Option D'],
        correctIndex: 0,
        explanation: `In the full version, Claude would generate accurate quiz questions about ${capitalizedTopic}.`
      },
      {
        id: '2',
        question: `What is a key application of ${capitalizedTopic}?`,
        options: ['Application 1', 'Application 2 (correct)', 'Application 3', 'Application 4'],
        correctIndex: 1,
        explanation: `Real applications of ${capitalizedTopic} would be covered here.`
      },
    ],
    mindmap: {
      id: 'root',
      label: capitalizedTopic,
      children: [
        {
          id: 'basics',
          label: 'Fundamentals',
          children: [
            { id: 'def', label: 'Definition' },
            { id: 'history', label: 'History' },
          ]
        },
        {
          id: 'concepts',
          label: 'Key Concepts',
          children: [
            { id: 'c1', label: 'Concept 1' },
            { id: 'c2', label: 'Concept 2' },
            { id: 'c3', label: 'Concept 3' },
          ]
        },
        {
          id: 'applications',
          label: 'Applications',
          children: [
            { id: 'a1', label: 'Use Case 1' },
            { id: 'a2', label: 'Use Case 2' },
          ]
        },
      ]
    }
  };
}
