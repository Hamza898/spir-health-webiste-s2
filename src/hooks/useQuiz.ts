import { useState, useCallback, useMemo } from 'react';
import { QuizQuestion, QuizResponse, QuizResults, SpiderGraphResults } from '@/types/quiz';
import { useSpiderGraph } from './useSpiderGraph';
import { getQuestionsForLevel } from '@/utils/quizUtils';

interface UseQuizProps {
  questions: QuizQuestion[];
}

export const useQuiz = (questions: QuizQuestion[] = []) => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);

  // Get questions for current level
  const currentLevelQuestions = useMemo(
    () => getQuestionsForLevel(questions, currentLevel),
    [questions, currentLevel]
  );

  // Get all questions up to current level (for progress calculation)
  const allQuestionsUpToCurrentLevel = useMemo(() => {
    let all: QuizQuestion[] = [];
    for (let i = 1; i <= currentLevel; i++) {
      all = all.concat(getQuestionsForLevel(questions, i));
    }
    return all;
  }, [questions, currentLevel]);

  // Get question counts per level
  const level1Questions = useMemo(() => getQuestionsForLevel(questions, 1), [questions]);
  const level2Questions = useMemo(() => getQuestionsForLevel(questions, 2), [questions]);
  const level3Questions = useMemo(() => getQuestionsForLevel(questions, 3), [questions]);

  const currentQuestion = currentLevelQuestions[currentQuestionIndex];
  
  // Calculate progress within current level
  const levelProgress = currentLevelQuestions.length > 0
    ? ((currentQuestionIndex + 1) / currentLevelQuestions.length) * 100
    : 0;

  // Calculate progress for each level
  const level1Progress = useMemo(() => {
    return responses.filter(r => {
      const q = questions.find(q => q.id === r.questionId);
      return q && q.id.startsWith('level1-');
    }).length;
  }, [responses, questions]);

  const level2Progress = useMemo(() => {
    return responses.filter(r => {
      const q = questions.find(q => q.id === r.questionId);
      return q && q.id.startsWith('level2-');
    }).length;
  }, [responses, questions]);

  const level3Progress = useMemo(() => {
    return responses.filter(r => {
      const q = questions.find(q => q.id === r.questionId);
      return q && q.id.startsWith('level3-');
    }).length;
  }, [responses, questions]);

  const spiderGraphData = useSpiderGraph(responses, questions);

  const answerQuestion = useCallback((answer: number) => {
    if (!currentQuestion) return;

    const newResponse: QuizResponse = {
      questionId: currentQuestion.id,
      answer,
      level: currentLevel,
    };

    setResponses(prev => {
      const updated = prev.filter(r => r.questionId !== currentQuestion.id);
      return [...updated, newResponse];
    });

    // Check if this is the last question in the current level
    const isLastQuestionInLevel = currentQuestionIndex >= currentLevelQuestions.length - 1;

    if (isLastQuestionInLevel) {
      // Check if this is the last level
      if (currentLevel >= 3) {
        setIsComplete(true);
      } else {
        // Show level complete modal
        setShowLevelComplete(true);
      }
    } else {
      // Move to next question in current level
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestion, currentQuestionIndex, currentLevel, currentLevelQuestions.length]);

  const goBack = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentLevel > 1) {
      // Go back to previous level's last question
      const prevLevelQuestions = getQuestionsForLevel(questions, currentLevel - 1);
      setCurrentLevel(prev => prev - 1);
      setCurrentQuestionIndex(prevLevelQuestions.length - 1);
    }
  }, [currentQuestionIndex, currentLevel, questions]);

  const continueToNextLevel = useCallback(() => {
    setShowLevelComplete(false);
    setCurrentLevel(prev => Math.min(3, prev + 1));
    setCurrentQuestionIndex(0);
  }, []);

  const viewReport = useCallback(() => {
    setShowLevelComplete(false);
    setIsComplete(true);
  }, []);

  const calculateResults = useCallback((): QuizResults => {
    // Calculate category scores from all responses
    const routineScores = responses
      .filter(r => {
        const q = questions.find(q => q.id === r.questionId);
        return q?.category === 'routine';
      })
      .reduce((sum, r) => sum + r.answer, 0);

    const recoveryScores = responses
      .filter(r => {
        const q = questions.find(q => q.id === r.questionId);
        return q?.category === 'recovery' || q?.category === 'sleep';
      })
      .reduce((sum, r) => sum + r.answer, 0);

    const fitnessScores = responses
      .filter(r => {
        const q = questions.find(q => q.id === r.questionId);
        return q?.category === 'fitness' || q?.category === 'activity';
      })
      .reduce((sum, r) => sum + r.answer, 0);

    const nutritionScores = responses
      .filter(r => {
        const q = questions.find(q => q.id === r.questionId);
        return q?.category === 'nutrition';
      })
      .reduce((sum, r) => sum + r.answer, 0);

    // Calculate lead level based on total score
    const totalScore = routineScores + recoveryScores + fitnessScores + nutritionScores;
    const maxPossibleScore = questions.length * 5; // Assuming max 5 points per question
    const leadLevel = Math.min(5, Math.max(1, Math.ceil((totalScore / maxPossibleScore) * 5)));

    return {
      routine: Math.round((routineScores / (level1Questions.length * 5)) * 100),
      recovery: Math.round((recoveryScores / (level1Questions.length * 5)) * 100),
      fitness: Math.round((fitnessScores / (level1Questions.length * 5)) * 100),
      nutrition: Math.round((nutritionScores / (level1Questions.length * 5)) * 100),
      leadLevel,
      totalScore,
    };
  }, [responses, questions, level1Questions.length]);

  const reset = useCallback(() => {
    setCurrentLevel(1);
    setCurrentQuestionIndex(0);
    setResponses([]);
    setIsComplete(false);
    setShowLevelComplete(false);
  }, []);

  return {
    currentQuestion,
    currentQuestionIndex,
    currentLevel,
    levelProgress,
    progress: levelProgress, // For backward compatibility
    responses,
    isComplete,
    showLevelComplete,
    answerQuestion,
    goBack,
    continueToNextLevel,
    viewReport,
    calculateResults,
    reset,
    totalQuestions: currentLevelQuestions.length,
    level1Total: level1Questions.length,
    level2Total: level2Questions.length,
    level3Total: level3Questions.length,
    level1Progress,
    level2Progress,
    level3Progress,
    spiderGraphData,
  };
};
