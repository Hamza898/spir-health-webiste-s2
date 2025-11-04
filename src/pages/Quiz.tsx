import { useNavigate } from "react-router-dom";
import { useQuiz } from "@/hooks/useQuiz";
import { QuizProgress } from "@/components/quiz/QuizProgress";
import { QuizQuestion } from "@/components/quiz/QuizQuestion";
import { QuizResults } from "@/components/quiz/QuizResults";
import LiveSpiderGraph from "@/components/quiz/LiveSpiderGraph";
import { useEffect, useState } from "react";
import api from "@/services/service.api";
type LevelData = [
  {
    questionNumber: string;
    category: string;
    question:string;
    options:string [];
    valueToUpdate:string [] | [{}];
    type:string;
  }
];
type QuizData = {
  level1:LevelData,
  level2:LevelData,
  level3:LevelData
};

const Quiz = () => {
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const navigate = useNavigate();
  const {
    currentQuestion,
    currentQuestionIndex,
    progress,
    responses,
    isComplete,
    answerQuestion,
    goBack,
    calculateResults,
    reset,
    totalQuestions,
    spiderGraphData,
  } = useQuiz();

  const handleClose = () => {
    navigate("/");
  };

  const handleDownload = () => {
    // Track conversion and redirect to SPiR app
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
        const result = await api.getQuizQuestions();
        console.log("Quiz API Result:", result);
      } catch (error) {
        console.error("Error fetching quiz data:", error);
      }
    };

    fetchQuizData();
  }, []);

  // Get current answer for the question
  const currentAnswer = responses.find(
    (r) => r.questionId === currentQuestion?.id
  )?.answer;

  if (isComplete) {
    const results = calculateResults();
    return (
      <div className="min-h-screen bg-background">
        <QuizResults
          results={results}
          responses={responses}
          onRestart={handleRestart}
          onDownload={handleDownload}
        />
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Loading quiz...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <QuizProgress
        progress={progress}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
        onBack={currentQuestionIndex > 0 ? goBack : undefined}
        onClose={handleClose}
        canGoBack={currentQuestionIndex > 0}
      />

      {/* Main content with safe padding from sticky header */}
      <div className="pt-16 sm:pt-20 pb-4 px-4 max-w-2xl mx-auto w-full min-h-[calc(100vh-80px)] flex flex-col">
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
    </div>
  );
};

export default Quiz;
