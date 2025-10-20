import { useMemo } from 'react';
import { QuizResponse, SpiderGraphResults, QUIZ_QUESTIONS } from '@/types/quiz';

export const useSpiderGraph = (responses: QuizResponse[]): SpiderGraphResults => {
  return useMemo(() => {
    const getQuestionScore = (questionId: string): number => {
      const response = responses.find(r => r.questionId === questionId);
      return response?.answer || 0;
    };

    // ROUTINE PLANNING - 1 question (max score: 5)
    const routinePlanningScore = getQuestionScore('routine-planning');
    const routinePlanning = Math.round((routinePlanningScore / 5) * 100);

    // ROUTINE EXECUTION - 1 question (max score: 5)
    const routineExecutionScore = getQuestionScore('routine-execution');
    const routineExecution = Math.round((routineExecutionScore / 5) * 100);

    // SLEEP QUALITY - 2 questions (sleep hours: max 5, well-rested days: max 5, total max: 10)
    const sleepQuantityScore = getQuestionScore('sleep-quantity');
    const sleepQualityScore = getQuestionScore('sleep-quality');
    const sleepTotal = sleepQuantityScore + sleepQualityScore;
    const sleepQuality = Math.round((sleepTotal / 10) * 100);

    // FITNESS LEVEL - 2 questions (fitness quality: max 5, movement: max 5, total max: 10)
    const fitnessQualityScore = getQuestionScore('fitness-quality');
    const constantMovementScore = getQuestionScore('constant-movement');
    const fitnessTotal = fitnessQualityScore + constantMovementScore;
    const fitnessLevel = Math.round((fitnessTotal / 10) * 100);

    // NUTRITION - 2 questions (quality: max 5, timing: max 5, total max: 10)
    const nutritionQualityScore = getQuestionScore('nutrition-quality');
    const nutritionTimingScore = getQuestionScore('nutrition-timing');
    const nutritionTotal = nutritionQualityScore + nutritionTimingScore;
    const nutrition = Math.round((nutritionTotal / 10) * 100);

    // FLOW STATE - 2 questions (frequency: max 5, importance: max 5, total max: 10)
    const flowFrequencyScore = getQuestionScore('flow-frequency');
    const flowImportanceScore = getQuestionScore('flow-importance');
    const flowTotal = flowFrequencyScore + flowImportanceScore;
    const flowState = Math.round((flowTotal / 10) * 100);

    const result = {
      routinePlanning: Math.max(5, Math.min(100, routinePlanning || 5)),
      routineExecution: Math.max(5, Math.min(100, routineExecution || 5)),
      sleepQuality: Math.max(5, Math.min(100, sleepQuality || 5)),
      fitnessLevel: Math.max(5, Math.min(100, fitnessLevel || 5)),
      nutrition: Math.max(5, Math.min(100, nutrition || 5)),
      flowState: Math.max(5, Math.min(100, flowState || 5)),
    };
    
    return result;
  }, [responses]);
};