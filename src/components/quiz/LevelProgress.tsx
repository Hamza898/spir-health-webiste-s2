import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';

interface LevelProgressProps {
  currentLevel: number;
  level1Progress: number;
  level2Progress: number;
  level3Progress: number;
  level1Total: number;
  level2Total: number;
  level3Total: number;
}

export const LevelProgress = ({
  currentLevel,
  level1Progress,
  level2Progress,
  level3Progress,
  level1Total,
  level2Total,
  level3Total,
}: LevelProgressProps) => {
  const getLevelStatus = (level: number) => {
    if (level < currentLevel) return 'completed';
    if (level === currentLevel) return 'active';
    return 'locked';
  };

  const getProgress = (level: number) => {
    switch (level) {
      case 1: return (level1Progress / level1Total) * 100;
      case 2: return (level2Progress / level2Total) * 100;
      case 3: return (level3Progress / level3Total) * 100;
      default: return 0;
    }
  };

  return (
    <div className="flex gap-2">
      {[1, 2, 3].map((level) => {
        const status = getLevelStatus(level);
        const progress = getProgress(level);
        const isActive = status === 'active';
        const isCompleted = status === 'completed';
        const isLocked = status === 'locked';

        return (
          <Card
            key={level}
            className={`flex-1 p-2 transition-all ${
              isActive
                ? 'border-primary shadow-md bg-primary/5'
                : isCompleted
                ? 'border-green-500/50 bg-green-500/5'
                : 'border-border/50 opacity-60'
            }`}
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-xs font-semibold ${
                      isActive
                        ? 'text-primary'
                        : isCompleted
                        ? 'text-green-600'
                        : 'text-muted-foreground'
                    }`}
                  >
                    Level {level}
                  </span>
                  {isCompleted && (
                    <span className="text-xs text-green-600 font-medium">✓</span>
                  )}
                  {isLocked && (
                    <span className="text-xs text-muted-foreground">🔒</span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {level === 1 && `${level1Progress}/${level1Total}`}
                  {level === 2 && `${level2Progress}/${level2Total}`}
                  {level === 3 && `${level3Progress}/${level3Total}`}
                </span>
              </div>
              <Progress
                value={isLocked ? 0 : progress}
                className={`h-1.5 ${
                  isCompleted ? 'bg-green-500/20' : isActive ? 'bg-primary/20' : ''
                }`}
              />
            </div>
          </Card>
        );
      })}
    </div>
  );
};

