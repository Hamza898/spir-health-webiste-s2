import { useMemo } from 'react';
import { QuizResponse, SpiderGraphResults, QuizQuestion } from '@/types/quiz';
import { normalizeValue, getSpiderGraphKeyFromCategory } from '@/utils/quizUtils';

export const useSpiderGraph = (
  responses: QuizResponse[],
  questions: QuizQuestion[] = []
): SpiderGraphResults => {
  return useMemo(() => {
    // Initialize all metrics to 0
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

    // Process each response
    responses.forEach((response) => {
      const question = questions.find((q) => q.id === response.questionId);
      if (!question) return;

      const selectedOptionIndex = response.answer;
      const valueToUpdate = question.valueToUpdate[selectedOptionIndex];

      if (!valueToUpdate) return;

      // Handle valueToUpdate - it can be an object with keys or a number
      if (typeof valueToUpdate === 'object' && valueToUpdate !== null) {
        // It's an object with spider graph keys
        Object.entries(valueToUpdate).forEach(([key, value]) => {
          const normalizedValue = normalizeValue(Number(value));
          // Map API key names to our internal key names
          let mappedKey = key;
          // Handle nutritionQuality from API (it's already nutritionQuality in our type)
          if (key === 'nutrition' || key === 'nutritionQuality') {
            mappedKey = 'nutritionQuality';
          }
          if (mappedKey in metrics) {
            metrics[mappedKey as keyof SpiderGraphResults] += normalizedValue;
          }
        });
      } else if (typeof valueToUpdate === 'number') {
        // It's a number - need to map to a key based on category
        const normalizedValue = normalizeValue(valueToUpdate);
        const key = getSpiderGraphKeyFromCategory(
          question.category,
          question.questionNumber
        );
        
        if (key && key in metrics) {
          metrics[key] += normalizedValue;
        }
      }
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

    return metrics;
  }, [responses, questions]);
};
