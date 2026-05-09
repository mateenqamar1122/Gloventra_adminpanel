import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy, Medal, Award } from 'lucide-react';
import { LeaderboardEntry } from '../types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="w-5 h-5 text-amber-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-gray-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-700" />;
    default:
      return <span className="text-sm font-medium text-muted-foreground">#{rank}</span>;
  }
};

const getRankStyle = (rank: number, isCurrentUser: boolean) => {
  if (isCurrentUser) return 'bg-primary/10 border-primary/30';
  switch (rank) {
    case 1:
      return 'bg-gradient-to-r from-amber-500/10 to-amber-500/5 border-amber-500/30';
    case 2:
      return 'bg-gradient-to-r from-gray-400/10 to-gray-400/5 border-gray-400/30';
    case 3:
      return 'bg-gradient-to-r from-amber-700/10 to-amber-700/5 border-amber-700/30';
    default:
      return 'bg-muted/50 border-transparent';
  }
};

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {entries.map((entry) => {
            const isCurrentUser = entry.userId === 'current';
            return (
              <div
                key={entry.userId}
                className={`flex items-center gap-4 p-3 rounded-lg border transition-all hover:shadow-sm ${getRankStyle(entry.rank, isCurrentUser)}`}
              >
                <div className="w-8 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                <Avatar className="h-10 w-10 border-2 border-background">
                  <AvatarImage src={entry.avatar} alt={entry.name} />
                  <AvatarFallback>{entry.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium truncate ${isCurrentUser ? 'text-primary' : 'text-foreground'}`}>
                    {entry.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Level {entry.level} • {entry.badges} badges
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">{entry.totalPoints.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
