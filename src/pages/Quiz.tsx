import { useNavigate } from "react-router-dom";
import { useQuiz } from "@/hooks/useQuiz";
import { LevelProgress } from "@/components/quiz/LevelProgress";
import { LevelCompleteModal } from "@/components/quiz/LevelCompleteModal";
import { QuizQuestion } from "@/components/quiz/QuizQuestion";
import { QuizResults } from "@/components/quiz/QuizResults";
import LiveSpiderGraph from "@/components/quiz/LiveSpiderGraph";
import { useEffect, useState } from "react";
import api from "@/services/service.api";
import { QuizQuestion as QuizQuestionType } from "@/types/quiz";
import { convertApiDataToQuizQuestions } from "@/utils/quizUtils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from "lucide-react";

const Quiz = () => {
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestionType[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const {
    currentQuestion,
    currentQuestionIndex,
    currentLevel,
    levelProgress,
    responses,
    isComplete,
    showLevelComplete,
    answerQuestion,
    goBack,
    continueToNextLevel,
    viewReport,
    calculateResults,
    reset,
    totalQuestions,
    level1Total,
    level2Total,
    level3Total,
    level1Progress,
    level2Progress,
    level3Progress,
    spiderGraphData,
    rawSpiderGraphData,
  } = useQuiz(quizQuestions);

  const handleClose = () => {
    navigate("/");
  };

  const handleDownload = () => {
    console.log("Quiz completed - redirect to SPiR app download");
    window.open(
      "https://apps.apple.com/us/app/spir-health/id6744603816",
      "_blank"
    );
  };

  const handleRestart = () => {
    reset();
  };

  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        setLoading(true);
        const result = await api.getQuizQuestions();
        console.log("Quiz API Result:", result);
        
        // Convert API data to QuizQuestion format
        const questions = convertApiDataToQuizQuestions(result);
        console.log("Converted questions:", questions);
        setQuizQuestions(questions);
      } catch (error) {
        console.error("Error fetching quiz data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuizData();
  }, []);

  // Get current answer for the question
  const currentAnswer = responses.find(
    (r) => r.questionId === currentQuestion?.id
  )?.answer;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Loading quiz...</p>
      </div>
    );
  }

  if (isComplete) {
    const results = calculateResults();
    return (
      <div className="min-h-screen bg-background">
        <QuizResults
          results={results}
          responses={responses}
          spiderGraphData={spiderGraphData}
          rawSpiderGraphData={rawSpiderGraphData}
          questions={quizQuestions}
          onRestart={handleRestart}
          onDownload={handleDownload}
        />
      </div>
    );
  }

  if (!currentQuestion || quizQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>No questions available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with level progress */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border/50 p-3 z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            {currentQuestionIndex > 0 || currentLevel > 1 ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={goBack}
                className="h-8 w-8"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            ) : null}
            <span className="text-sm font-medium text-muted-foreground">
              Level {currentLevel} - Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Level Progress Bars */}
        <LevelProgress
          currentLevel={currentLevel}
          level1Progress={level1Progress}
          level2Progress={level2Progress}
          level3Progress={level3Progress}
          level1Total={level1Total}
          level2Total={level2Total}
          level3Total={level3Total}
        />
      </div>

      {/* Main content with safe padding from sticky header */}
      <div className="pt-4 pb-4 px-4 max-w-2xl mx-auto w-full min-h-[calc(100vh-200px)] flex flex-col">
        {/* Compact Spider Graph on top */}
        <div className="mb-6">
          <LiveSpiderGraph
            data={spiderGraphData}
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={totalQuestions}
          />
        </div>

        {/* Question below - takes remaining space */}
        <div className="flex-1">
          <QuizQuestion
            question={currentQuestion}
            onAnswer={answerQuestion}
            selectedAnswer={currentAnswer}
          />
        </div>
      </div>

      {/* Level Complete Modal */}
      <LevelCompleteModal
        open={showLevelComplete}
        level={currentLevel}
        spiderGraphData={spiderGraphData}
        onContinue={continueToNextLevel}
        onViewReport={viewReport}
      />
    </div>
  );
};

export default Quiz;
