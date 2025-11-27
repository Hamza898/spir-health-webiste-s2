import { QuizQuestion, QuizResponse, SpiderGraphResults } from '@/types/quiz';
import { QuizData as ApiResponse } from '@/services/service.api';

// Convert API response to QuizQuestion format
export const convertApiQuestionToQuizQuestion = (
  apiQuestion: ApiResponse['level1'][0],
  level: number,
  questionIndex: number
): QuizQuestion => {
  // Convert options array to { label, value } format
  const options = apiQuestion.options.map((option, index) => ({
    label: option,
    value: index,
  }));

  // Parse valueToUpdate - handle both string array and object array
  const valueToUpdate: Array<Record<string, number> | number> = apiQuestion.valueToUpdate.map((val) => {
    // Handle empty object case
    if (typeof val === 'object' && val !== null && Object.keys(val).length === 0) {
      return 0;
    }
    
    if (typeof val === 'string') {
      // Check if it's an empty string
      if (val.trim() === '' || val === '{}') {
        return 0;
      }
      
      try {
        // Try to parse as JSON object
        const parsed = JSON.parse(val);
        if (typeof parsed === 'object' && parsed !== null && Object.keys(parsed).length > 0) {
          // Convert string values to numbers in the object
          const result: Record<string, number> = {};
          Object.entries(parsed).forEach(([key, value]) => {
            const numValue = typeof value === 'number' ? value : parseFloat(String(value));
            if (!isNaN(numValue)) {
              result[key] = numValue;
            }
          });
          return Object.keys(result).length > 0 ? result : 0;
        }
        // If it's a number string, return as number
        const num = parseFloat(val);
        return isNaN(num) ? 0 : num;
      } catch {
        // If parsing fails, try to convert to number
        const num = parseFloat(val);
        return isNaN(num) ? 0 : num;
      }
    }
    
    if (typeof val === 'object' && val !== null) {
      // It's already an object - convert string values to numbers
      const result: Record<string, number> = {};
      Object.entries(val).forEach(([key, value]) => {
        const numValue = typeof value === 'number' ? value : parseFloat(String(value));
        if (!isNaN(numValue)) {
          result[key] = numValue;
        }
      });
      return Object.keys(result).length > 0 ? result : 0;
    }
    
    if (typeof val === 'number') {
      return val;
    }
    
    return 0;
  });

  return {
    id: `level${level}-q${apiQuestion.questionNumber}`,
    questionNumber: parseInt(apiQuestion.questionNumber.toString()),
    category: apiQuestion.category as QuizQuestion['category'],
    question: apiQuestion.question,
    options,
    valueToUpdate,
    type: apiQuestion.type,
  };
};

// Convert API QuizData to flat array of QuizQuestions with level info
export const convertApiDataToQuizQuestions = (apiData: ApiResponse): QuizQuestion[] => {
  const questions: QuizQuestion[] = [];

  // Convert level1 questions
  apiData.level1.forEach((q, index) => {
    questions.push(convertApiQuestionToQuizQuestion(q, 1, index));
  });

  // Convert level2 questions
  apiData.level2.forEach((q, index) => {
    questions.push(convertApiQuestionToQuizQuestion(q, 2, index));
  });

  // Convert level3 questions
  apiData.level3.forEach((q, index) => {
    questions.push(convertApiQuestionToQuizQuestion(q, 3, index));
  });

  return questions;
};

// Get questions for a specific level
export const getQuestionsForLevel = (questions: QuizQuestion[], level: number): QuizQuestion[] => {
  return questions.filter((q) => {
    const levelFromId = parseInt(q.id.split('-')[0].replace('level', ''));
    return levelFromId === level;
  });
};

// Custom scaling rules for spider graph metrics
const DEFAULT_API_MAX = 300;

const METRIC_MAX_VALUES: Partial<Record<keyof SpiderGraphResults, number>> = {
  constantMovement: 300,
  sleepQuantity: 300,
  sleepQuality: 300,
  routinePlanning: 300,
  routineExecution: 300,
  nutritionQuality: 300,
  nutritionIQ: 300,
  fitnessLevel: 300,
};

// Normalize value to 0-100 range while respecting metric-specific scales
export const normalizeValue = (
  value: number,
  key?: keyof SpiderGraphResults
): number => {
  if (!Number.isFinite(value)) return 0;

  const base = key && METRIC_MAX_VALUES[key] ? METRIC_MAX_VALUES[key]! : DEFAULT_API_MAX;
  if (base <= 0) return 0;

  const scaled = (value / base) * 100;
  return Math.max(0, Math.min(100, scaled));
};

// Map category to spider graph key (fallback if valueToUpdate doesn't have keys)
export const getSpiderGraphKeyFromCategory = (
  category: string,
  questionNumber: number
): keyof import('@/types/quiz').SpiderGraphResults | null => {
  const categoryMap: Record<string, Array<keyof import('@/types/quiz').SpiderGraphResults>> = {
    routine: ['routinePlanning', 'routineExecution'],
    activity: ['constantMovement', 'fitnessLevel'],
    sleep: ['sleepQuality', 'sleepQuantity'],
    nutrition: ['nutritionQuality', 'nutritionIQ'],
    fitness: ['fitnessLevel', 'constantMovement'],
    recovery: ['sleepQuality', 'sleepQuantity'],
    bonus: [], // Bonus questions might update multiple keys via valueToUpdate - should use valueToUpdate object
  };

  const keys = categoryMap[category] || [];
  if (keys.length > 0) {
    // Use question number to determine which key (alternating)
    // For questions within the same category, alternate between available keys
    const index = (questionNumber - 1) % keys.length;
    return keys[index];
  }

  return null;
};

export const formatSurveyResponses = (
  responses: QuizResponse[],
  questions: QuizQuestion[]
) => {
  const survey = {
    level1: [] as Array<{ questionNumber: number; answer: string }>,
    level2: [] as Array<{ questionNumber: number; answer: string }>,
    level3: [] as Array<{ questionNumber: number; answer: string }>,
  };

  responses.forEach((response) => {
    const question = questions.find((q) => q.id === response.questionId);
    const levelMatch = question?.id.match(/^level(\d+)-/);
    const levelNumber = levelMatch ? Number(levelMatch[1]) : response.level;
    const levelKey = `level${levelNumber}` as 'level1' | 'level2' | 'level3';

    const option =
      question?.options.find((opt) => opt.value === response.answer) ||
      question?.options[response.answer];

    survey[levelKey].push({
      questionNumber: question?.questionNumber ?? response.level,
      answer: option?.label ?? String(response.answer),
    });
  });

  return survey;
};

