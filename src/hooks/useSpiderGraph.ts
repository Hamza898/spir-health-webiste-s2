import { useMemo } from 'react';
import { QuizResponse, SpiderGraphResults, QuizQuestion } from '@/types/quiz';
import { normalizeValue, getSpiderGraphKeyFromCategory } from '@/utils/quizUtils';

export interface SpiderGraphHookResult {
  metrics: SpiderGraphResults;
  rawMetrics: SpiderGraphResults;
}

export const useSpiderGraph = (
  responses: QuizResponse[],
  questions: QuizQuestion[] = []
): SpiderGraphHookResult => {
  return useMemo(() => {
    const rawMetrics: SpiderGraphResults = {
      routinePlanning: 0,
      routineExecution: 0,
      sleepQuality: 0,
      fitnessLevel: 0,
      nutritionQuality: 0,
      sleepQuantity: 0,
      constantMovement: 0,
      nutritionIQ: 0,
    };

    // Process each response to accumulate raw totals
    responses.forEach((response) => {
      const question = questions.find((q) => q.id === response.questionId);
      if (!question) return;

      const selectedOptionIndex = response.answer;
      const valueToUpdate = question.valueToUpdate[selectedOptionIndex];

      if (!valueToUpdate) return;

      if (typeof valueToUpdate === 'object' && valueToUpdate !== null) {
        Object.entries(valueToUpdate).forEach(([key, value]) => {
          const metricKey = (key === 'nutrition' ? 'nutritionQuality' : key) as keyof SpiderGraphResults;
          if (!(metricKey in rawMetrics)) return;
          rawMetrics[metricKey] += Number(value);
        });
      } else if (typeof valueToUpdate === 'number') {
        const key = getSpiderGraphKeyFromCategory(
          question.category,
          question.questionNumber
        );
        
        if (key && key in rawMetrics) {
          rawMetrics[key] += valueToUpdate;
        }
      }
    });

    // Convert raw totals to normalized metrics for display
    const metrics: SpiderGraphResults = {
      routinePlanning: 0,
      routineExecution: 0,
      sleepQuality: 0,
      fitnessLevel: 0,
      nutritionQuality: 0,
      sleepQuantity: 0,
      constantMovement: 0,
      nutritionIQ: 0,
    };

    (Object.keys(metrics) as Array<keyof SpiderGraphResults>).forEach((key) => {
      metrics[key] = normalizeValue(rawMetrics[key], key);
    });

    // Clamp all values to 0-100 range
    Object.keys(metrics).forEach((key) => {
      const metricKey = key as keyof SpiderGraphResults;
      metrics[metricKey] = Math.max(0, Math.min(100, metrics[metricKey]));
    });

    // Ensure minimum values of 5 for visibility
    Object.keys(metrics).forEach((key) => {
      const metricKey = key as keyof SpiderGraphResults;
      if (metrics[metricKey] === 0 && responses.length > 0) {
        metrics[metricKey] = 5; // Minimum visibility
      }
    });

    return { metrics, rawMetrics };
  }, [responses, questions]);
};
