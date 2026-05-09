import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Zap, TrendingUp } from 'lucide-react';
import { UserLevel } from '../types';

interface LevelProgressBarProps {
  userLevel: UserLevel;
  progressPercentage: number;
}

export const LevelProgressBar: React.FC<LevelProgressBarProps> = ({
  userLevel,
  progressPercentage
}) => {
  return (
    <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 border-primary/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-lg">
              {userLevel.level}
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">{userLevel.title}</h3>
              <p className="text-muted-foreground text-sm">Level {userLevel.level}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-primary">
              <Star className="w-5 h-5 fill-primary" />
              <span className="font-bold text-lg">{userLevel.totalXP.toLocaleString()} XP</span>
            </div>
            <p className="text-sm text-muted-foreground">Total earned</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <Zap className="w-4 h-4 text-primary" />
              Progress to Level {userLevel.level + 1}
            </span>
            <span className="font-medium text-foreground">
              {userLevel.currentXP.toLocaleString()} / {userLevel.requiredXP.toLocaleString()} XP
            </span>
          </div>
          <Progress value={progressPercentage} className="h-3" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{Math.round(progressPercentage)}% complete</span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {(userLevel.requiredXP - userLevel.currentXP).toLocaleString()} XP to go
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
