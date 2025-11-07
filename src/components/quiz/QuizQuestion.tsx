import { QuizQuestion as QuizQuestionType } from '@/types/quiz';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface QuizQuestionProps {
  question: QuizQuestionType;
  onAnswer: (value: number) => void;
  selectedAnswer?: number;
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'routine': return 'bg-blue-500/10 text-blue-600 border-blue-200';
    case 'recovery': return 'bg-green-500/10 text-green-600 border-green-200';
    case 'fitness': return 'bg-orange-500/10 text-orange-600 border-orange-200';
    case 'nutrition': return 'bg-purple-500/10 text-purple-600 border-purple-200';
    case 'qualification': return 'bg-pink-500/10 text-pink-600 border-pink-200';
    case 'activity': return 'bg-orange-500/10 text-orange-600 border-orange-200';
    case 'sleep': return 'bg-green-500/10 text-green-600 border-green-200';
    case 'bonus': return 'bg-yellow-500/10 text-yellow-600 border-yellow-200';
    default: return 'bg-gray-500/10 text-gray-600 border-gray-200';
  }
};

const getCategoryName = (category: string) => {
  switch (category) {
    case 'qualification': return null; // Don't show category for qualification questions
    case 'bonus': return null; // Don't show category for bonus questions
    default: return category.charAt(0).toUpperCase() + category.slice(1);
  }
};

export const QuizQuestion = ({ question, onAnswer, selectedAnswer }: QuizQuestionProps) => {
  return (
    <div className="w-full">
      <div className="max-w-lg mx-auto w-full">
        <div className="mb-4">
          {getCategoryName(question.category) && (
            <Badge 
              variant="outline" 
              className={`mb-3 ${getCategoryColor(question.category)}`}
            >
              {getCategoryName(question.category)}
            </Badge>
          )}
          <h2 className="text-lg sm:text-xl font-semibold leading-tight text-foreground">
            {question.question}
          </h2>
        </div>

        <div className="space-y-2 sm:space-y-3">
          {question.options.map((option, index) => (
            <Card
              key={index}
              className={`p-3 sm:p-4 cursor-pointer transition-all hover:shadow-md border-2 ${
                selectedAnswer === option.value
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => onAnswer(option.value)}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {option.label}
                </span>
                <div className={`w-4 h-4 rounded-full border-2 transition-colors ${
                  selectedAnswer === option.value
                    ? 'border-primary bg-primary'
                    : 'border-muted-foreground'
                }`}>
                  {selectedAnswer === option.value && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {selectedAnswer && (
          <Button 
            onClick={() => onAnswer(selectedAnswer)} 
            className="mt-4 sm:mt-6 w-full h-10 sm:h-12 text-base font-medium"
          >
            Continue →
          </Button>
        )}
      </div>
    </div>
  );
};