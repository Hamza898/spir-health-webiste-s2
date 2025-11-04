import { useState, useCallback } from 'react';
import { QuizQuestion, QuizResponse, QuizResults, SpiderGraphResults, QUIZ_QUESTIONS } from '@/types/quiz';
import { useSpiderGraph } from './useSpiderGraph';

export const useQuiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;
  const spiderGraphData = useSpiderGraph(responses);

  const answerQuestion = useCallback((answer: number) => {
    const newResponse: QuizResponse = {
      questionId: currentQuestion.id,
      answer
    };

    setResponses(prev => {
      const updated = prev.filter(r => r.questionId !== currentQuestion.id);
      return [...updated, newResponse];
    });

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  }, [currentQuestion, currentQuestionIndex]);

  const goBack = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  const calculateResults = useCallback((): QuizResults => {
    const routineScores = responses
      .filter(r => QUIZ_QUESTIONS.find(q => q.id === r.questionId)?.category === 'routine')
      .reduce((sum, r) => sum + r.answer, 0);

    const recoveryScores = responses
      .filter(r => QUIZ_QUESTIONS.find(q => q.id === r.questionId)?.category === 'recovery')
      .reduce((sum, r) => sum + r.answer, 0);

    const fitnessScores = responses
      .filter(r => QUIZ_QUESTIONS.find(q => q.id === r.questionId)?.category === 'fitness')
      .reduce((sum, r) => sum + r.answer, 0);

    const nutritionScores = responses
      .filter(r => QUIZ_QUESTIONS.find(q => q.id === r.questionId)?.category === 'nutrition')
      .reduce((sum, r) => sum + r.answer, 0);

    const qualificationScores = responses
      .filter(r => QUIZ_QUESTIONS.find(q => q.id === r.questionId)?.category === 'qualification')
      .reduce((sum, r) => sum + r.answer, 0);

    // Calculate lead level (1-5) based on qualification scores
    const maxQualificationScore = 500; // Max possible score for qualification (7 questions × 5 points)
    const leadLevel = Math.min(5, Math.max(1, Math.ceil((qualificationScores / maxQualificationScore) * 5)));

    const totalScore = routineScores + recoveryScores + fitnessScores + nutritionScores;

    return {
      routine: Math.round((routineScores / 10) * 100), // Max routine score is 10 (2 questions × 5 points)
      recovery: Math.round((recoveryScores / 15) * 100), // Max recovery score is 15 (3 questions × 5 points)
      fitness: Math.round((fitnessScores / 10) * 100), // Max fitness score is 10 (2 questions × 5 points)
      nutrition: Math.round((nutritionScores / 10) * 100), // Max nutrition score is 10 (2 questions × 5 points)
      leadLevel,
      totalScore
    };
  }, [responses]);

  const reset = useCallback(() => {
    setCurrentQuestionIndex(0);
    setResponses([]);
    setIsComplete(false);
  }, []);

  return {
    currentQuestion,
    currentQuestionIndex,
    progress,
    responses,
    isComplete,
    answerQuestion,
    goBack,
    calculateResults,
    reset,
    totalQuestions: QUIZ_QUESTIONS.length,
    spiderGraphData
  };
};