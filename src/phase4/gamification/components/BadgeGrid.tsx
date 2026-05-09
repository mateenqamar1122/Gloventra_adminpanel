import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge as BadgeUI } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Lock, CheckCircle } from 'lucide-react';
import { Badge } from '../types';

interface BadgeGridProps {
  badges: Badge[];
  selectedRarity: string;
  onRarityChange: (rarity: string) => void;
}

const rarityColors: Record<string, string> = {
  common: 'bg-muted text-muted-foreground border-muted-foreground/20',
  rare: 'bg-blue-500/10 text-blue-600 border-blue-500/30',
  epic: 'bg-purple-500/10 text-purple-600 border-purple-500/30',
  legendary: 'bg-amber-500/10 text-amber-600 border-amber-500/30'
};

const rarityGlow: Record<string, string> = {
  common: '',
  rare: 'shadow-blue-500/20',
  epic: 'shadow-purple-500/30',
  legendary: 'shadow-amber-500/40 animate-pulse'
};

export const BadgeGrid: React.FC<BadgeGridProps> = ({
  badges,
  selectedRarity,
  onRarityChange
}) => {
  const rarities = ['all', 'common', 'rare', 'epic', 'legendary'];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Badges Collection</CardTitle>
          <div className="flex gap-2">
            {rarities.map((rarity) => (
              <button
                key={rarity}
                onClick={() => onRarityChange(rarity)}
                className={`px-3 py-1 text-xs rounded-full capitalize transition-all ${
                  selectedRarity === rarity
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {rarity}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-4">
          <TooltipProvider>
            {badges.map((badge) => (
              <Tooltip key={badge.id}>
                <TooltipTrigger asChild>
                  <div
                    className={`relative p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      badge.isEarned
                        ? `${rarityColors[badge.rarity]} shadow-lg ${rarityGlow[badge.rarity]}`
                        : 'bg-muted/30 border-dashed border-muted-foreground/20 opacity-50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <p className="text-xs font-medium truncate">{badge.name}</p>
                      {badge.isEarned ? (
                        <CheckCircle className="w-4 h-4 text-green-500 absolute top-2 right-2" />
                      ) : (
                        <Lock className="w-4 h-4 text-muted-foreground absolute top-2 right-2" />
                      )}
                    </div>
                    <BadgeUI
                      variant="outline"
                      className={`absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] capitalize ${rarityColors[badge.rarity]}`}
                    >
                      {badge.rarity}
                    </BadgeUI>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs">
                  <div className="space-y-1">
                    <p className="font-semibold">{badge.name}</p>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    <p className="text-xs text-muted-foreground italic">{badge.requirement}</p>
                    {badge.earnedAt && (
                      <p className="text-xs text-green-500">
                        Earned on {new Date(badge.earnedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
};
