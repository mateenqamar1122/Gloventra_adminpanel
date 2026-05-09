import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUp, ArrowDown, Clock } from 'lucide-react';
import { PointsActivity } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface PointsHistoryProps {
  activities: PointsActivity[];
}

export const PointsHistory: React.FC<PointsHistoryProps> = ({ activities }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === 'earned'
                      ? 'bg-green-500/10 text-green-500'
                      : 'bg-red-500/10 text-red-500'
                  }`}
                >
                  {activity.type === 'earned' ? (
                    <ArrowUp className="w-4 h-4" />
                  ) : (
                    <ArrowDown className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
              <span
                className={`font-bold ${
                  activity.type === 'earned' ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {activity.type === 'earned' ? '+' : ''}{activity.points} XP
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
