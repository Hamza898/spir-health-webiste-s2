import { Flame, Calendar } from 'lucide-react';

interface StreakCounterProps {
  streak: number;
  goal: number;
  className?: string;
}

export const StreakCounter = ({ streak, goal, className = "" }: StreakCounterProps) => {
  return (
    <div className={`streak-counter ${className}`}>
      <div className="flex items-center space-x-3">
        <div className="relative">
          <Flame className="w-8 h-8 text-burnt-orange animate-pulse" />
          <div className="absolute inset-0 animate-ping">
            <Flame className="w-8 h-8 text-burnt-orange opacity-30" />
          </div>
        </div>
        <div>
          <div className="text-2xl font-bold text-gradient">{streak}</div>
          <div className="text-sm text-muted-foreground flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            day streak
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Goal Progress</span>
          <span>{streak}/{goal}</span>
        </div>
        <div className="w-full bg-secondary h-2 rounded-full">
          <div 
            className="h-full bg-gradient-to-r from-burnt-orange to-electric-blue rounded-full transition-all duration-1000"
            style={{ width: `${Math.min((streak / goal) * 100, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};