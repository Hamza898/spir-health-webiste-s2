import { useEffect, useState } from 'react';

interface XPBarProps {
  currentXP: number;
  maxXP: number;
  level: number;
  className?: string;
}

export const XPBar = ({ currentXP, maxXP, level, className = "" }: XPBarProps) => {
  const [progress, setProgress] = useState(0);
  const percentage = (currentXP / maxXP) * 100;

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percentage);
    }, 500);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-electric-blue">Level {level}</span>
        <span className="text-sm text-muted-foreground">{currentXP}/{maxXP} XP</span>
      </div>
      <div className="xp-bar">
        <div 
          className="xp-fill" 
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
      </div>
    </div>
  );
};