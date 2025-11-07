import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trophy, ArrowRight, FileText } from 'lucide-react';
import CustomSpiderGraph from './CustomSpiderGraph';
import { SpiderGraphResults } from '@/types/quiz';

interface LevelCompleteModalProps {
  open: boolean;
  level: number;
  spiderGraphData: SpiderGraphResults;
  onContinue: () => void;
  onViewReport: () => void;
}

export const LevelCompleteModal = ({
  open,
  level,
  spiderGraphData,
  onContinue,
  onViewReport,
}: LevelCompleteModalProps) => {
  // If user closes the modal (ESC or click outside), continue to next level
  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen && open) {
      // Modal was closed - continue to next level
      onContinue();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">
            Level {level} Complete!
          </DialogTitle>
          <DialogDescription className="text-center">
            Great job! You've completed Level {level}. Check out your progress so far.
          </DialogDescription>
        </DialogHeader>

        <div className="my-6">
          <div className="h-64 w-full mb-4">
            <CustomSpiderGraph data={spiderGraphData} />
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={onContinue}
            className="w-full h-12 text-base font-medium"
          >
            Continue to Level {level + 1}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            variant="outline"
            onClick={onViewReport}
            className="w-full h-12 text-base"
          >
            <FileText className="w-4 h-4 mr-2" />
            View Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

