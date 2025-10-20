import { Progress } from '@/components/ui/progress';
import { ArrowLeft, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuizProgressProps {
  progress: number;
  currentQuestion: number;
  totalQuestions: number;
  onBack?: () => void;
  onClose?: () => void;
  canGoBack?: boolean;
}

export const QuizProgress = ({ 
  progress, 
  currentQuestion, 
  totalQuestions, 
  onBack, 
  onClose,
  canGoBack = true 
}: QuizProgressProps) => {
  return (
    <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border/50 p-4 z-10">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {canGoBack && onBack && (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onBack}
              className="h-8 w-8"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <span className="text-sm font-medium text-muted-foreground">
            Question {currentQuestion} of {totalQuestions}
          </span>
        </div>
        {onClose && (
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
};