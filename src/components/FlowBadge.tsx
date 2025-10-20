import { Zap, Star, Crown } from 'lucide-react';

interface FlowBadgeProps {
  type: 'beginner' | 'elite' | 'flow-master';
  label: string;
  className?: string;
}

const badgeConfig = {
  'beginner': {
    icon: Zap,
    bg: 'bg-gold',
    glow: 'glow-gold'
  },
  'elite': {
    icon: Star,
    bg: 'bg-gold',
    glow: 'glow-gold'
  },
  'flow-master': {
    icon: Crown,
    bg: 'bg-gold',
    glow: 'glow-gold'
  }
};

export const FlowBadge = ({ type, label, className = "" }: FlowBadgeProps) => {
  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-full ${config.bg} ${config.glow} ${className}`}>
      <Icon className="w-4 h-4 mr-2 text-charcoal" />
      <span className="text-sm font-bold text-charcoal">{label}</span>
    </div>
  );
};
