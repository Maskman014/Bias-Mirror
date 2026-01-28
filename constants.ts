
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: "You read a news article that strongly supports your political views. How likely are you to check the source's credibility before sharing it?",
    type: 'scale',
    category: 'Confirmation Bias'
  },
  {
    id: 'q2',
    text: "You are given $100. You can either keep it, or flip a coin: heads you win $150 more, tails you lose the $100. What do you do?",
    type: 'choice',
    options: ['Keep the $100', 'Flip the coin'],
    category: 'Loss Aversion'
  },
  {
    id: 'q3',
    text: "How much do you trust your intuition compared to hard data when making a major life decision?",
    type: 'scale',
    category: 'Decision Style'
  },
  {
    id: 'q4',
    text: "A project you spent months on is failing. Do you double down on resources to save it or cut your losses immediately?",
    type: 'choice',
    options: ['Double down', 'Cut losses'],
    category: 'Sunk Cost Fallacy'
  },
  {
    id: 'q5',
    text: "Describe a time you changed your mind on a deeply held belief. What triggered it?",
    type: 'text',
    category: 'Cognitive Flexibility'
  },
  {
    id: 'q6',
    text: "On a scale of 1-5, how often do you find yourself thinking 'I knew that was going to happen' after an event occurs?",
    type: 'scale',
    category: 'Hindsight Bias'
  },
  {
    id: 'q7',
    text: "You hear a rumor from one colleague. Later, you hear a contradictory fact from a report. Which do you weight more heavily?",
    type: 'choice',
    options: ['The colleague (Social proof)', 'The report (Data)'],
    category: 'Authority/Social Bias'
  },
  {
    id: 'q8',
    text: "If a surgery has a 90% success rate, do you feel differently than if it has a 10% failure rate?",
    type: 'choice',
    options: ['Yes, success sounds better', 'No, they are the same'],
    category: 'Framing Effect'
  },
  {
    id: 'q9',
    text: "How many people do you think would agree with your views on a controversial topic?",
    type: 'scale',
    category: 'False Consensus Effect'
  },
  {
    id: 'q10',
    text: "When something goes wrong in your life, do you usually blame external circumstances or your own choices?",
    type: 'scale',
    category: 'Self-Serving Bias'
  },
  {
    id: 'q11',
    text: "A stranger is rude to you at a coffee shop. Do you assume they are a mean person or having a bad day?",
    type: 'choice',
    options: ['Mean person', 'Bad day'],
    category: 'Fundamental Attribution Error'
  },
  {
    id: 'q12',
    text: "Briefly explain how you decide which brand of electronics to buy.",
    type: 'text',
    category: 'Decision Logic'
  }
];
