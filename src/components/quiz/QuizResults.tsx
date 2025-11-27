import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { QuizResults as QuizResultsType, QuizResponse, SpiderGraphResults, QuizQuestion } from '@/types/quiz';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Trophy, Star, Target, Activity, Mail, Loader2 } from 'lucide-react';
import CustomSpiderGraph from './CustomSpiderGraph';
import { useSpiderGraph } from '@/hooks/useSpiderGraph';
import { useUserStore } from '@/stores/userStore';
import api from '@/services/service.api';
import { formatSurveyResponses } from '@/utils/quizUtils';

interface QuizResultsProps {
  results: QuizResultsType;
  responses: QuizResponse[];
  spiderGraphData?: SpiderGraphResults;
  rawSpiderGraphData?: SpiderGraphResults;
  questions?: QuizQuestion[];
  onRestart: () => void;
  onDownload: () => void;
}

const getLeadLevelInfo = (level: number) => {
  switch (level) {
    case 5: return { label: 'Elite Performer', color: 'bg-yellow-500', icon: Trophy };
    case 4: return { label: 'Advanced Optimizer', color: 'bg-purple-500', icon: Star };
    case 3: return { label: 'Committed Improver', color: 'bg-blue-500', icon: Target };
    case 2: return { label: 'Developing Habits', color: 'bg-green-500', icon: Activity };
    default: return { label: 'Getting Started', color: 'bg-gray-500', icon: Activity };
  }
};

export const QuizResults = ({
  results,
  responses,
  spiderGraphData: propSpiderGraphData,
  rawSpiderGraphData,
  questions = [],
  onRestart,
  onDownload,
}: QuizResultsProps) => {
  const navigate = useNavigate();
  const leadInfo = getLeadLevelInfo(results.leadLevel);
  const LeadIcon = leadInfo.icon;
  // Use provided spiderGraphData or fallback to calculating it (for backward compatibility)
  const { metrics: calculatedSpiderGraphData, rawMetrics: calculatedRawGraphData } = useSpiderGraph(responses, questions);
  const spiderGraphData = propSpiderGraphData || calculatedSpiderGraphData;
  const effectiveRawGraph = rawSpiderGraphData || calculatedRawGraphData;
  const { user } = useUserStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleGetPlan = async () => {
    if (!user) {
      navigate('/email-signup', {
        state: {
          results,
          responses,
          spiderGraphData,
          rawSpiderGraphData: effectiveRawGraph,
          questions,
        },
      });
      return;
    }

    if (isSubmitting) return;

    try {
      setSubmitError(null);
      setIsSubmitting(true);

      const token = localStorage.getItem('token')?.trim();
      const surveyPayload = formatSurveyResponses(responses, questions);

      await api.submitSurvey({
        survey: surveyPayload,
        graphData: effectiveRawGraph,
        chatBotAnswers: [],
        isComplete: true,
        token,
      });

      navigate('/email-signup', {
        state: {
          results,
          responses,
          spiderGraphData,
          rawSpiderGraphData: effectiveRawGraph,
          questions,
        },
      });
    } catch (error) {
      console.error('Error submitting personalized plan request:', error);
      setSubmitError(
        error instanceof Error ? error.message : 'Failed to submit plan request.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="px-4 py-6 min-h-screen">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${leadInfo.color} text-white mb-4`}>
            <LeadIcon className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Your GOLD STANDARD Results
          </h1>
          <Badge variant="outline" className="text-sm">
            {leadInfo.label} (Level {results.leadLevel})
          </Badge>
        </div>

        {/* Spider Graph */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground text-center mb-4">
            Your Complete Performance Profile
          </h3>
          <div className="h-80 w-full">
            <CustomSpiderGraph data={spiderGraphData} />
          </div>
        </div>

        {/* Category Scores */}
        <div className="space-y-4 mb-8">
          <Card className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-sm">Routine Optimization</span>
              <span className="text-sm font-bold">{results.routine}%</span>
            </div>
            <Progress value={results.routine} className="h-2" />
          </Card>

          <Card className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-sm">Recovery Quality</span>
              <span className="text-sm font-bold">{results.recovery}%</span>
            </div>
            <Progress value={results.recovery} className="h-2" />
          </Card>

          <Card className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-sm">Fitness Level</span>
              <span className="text-sm font-bold">{results.fitness}%</span>
            </div>
            <Progress value={results.fitness} className="h-2" />
          </Card>

          <Card className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-sm">Nutrition Quality</span>
              <span className="text-sm font-bold">{results.nutrition}%</span>
            </div>
            <Progress value={results.nutrition} className="h-2" />
          </Card>
        </div>

        {/* Insights */}
        <Card className="p-6 mb-8">
          <h3 className="font-semibold mb-4">Your Personalized Insights</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              Based on your results, you're a <strong>{leadInfo.label}</strong> ready to take your performance to the next level.
            </p>
            <p>
              SPiR can help you optimize your weakest areas while maximizing your strongest ones through personalized, NASA-proven protocols.
            </p>
            <p>
              Ready to turn these insights into action? Download SPiR and get your customized optimization plan.
            </p>
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3">
          <div className="space-y-2">
            {submitError && (
              <p className="text-sm text-red-500 text-center">{submitError}</p>
            )}
            <Button 
              onClick={handleGetPlan} 
              className="w-full h-12 text-base font-medium"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 mr-2" />
                  Get My Custom SPiR Plan
                </>
              )}
            </Button>
          </div>
          <Button 
            variant="ghost" 
            onClick={onRestart} 
            className="w-full h-12 text-base"
          >
            Retake Quiz
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-8 text-xs text-muted-foreground">
          <p>Join 2,000+ high performers already optimizing with SPiR</p>
        </div>
      </div>
    </div>
  );
};