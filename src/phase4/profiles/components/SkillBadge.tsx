import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skill } from '../types';

interface SkillBadgeProps {
  skill: Skill;
  onRemove?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const SkillBadge = ({ skill, onRemove, size = 'md' }: SkillBadgeProps) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <Badge
      variant="secondary"
      className={`${sizeClasses[size]} bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex items-center gap-1`}
    >
      {skill.name}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-1 hover:bg-primary/30 rounded-full p-0.5"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </Badge>
  );
};
