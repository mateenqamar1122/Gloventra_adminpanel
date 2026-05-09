import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, MousePointer2, MessageCircle, Users, Briefcase, Star, Clock } from 'lucide-react';
import { ActivityEvent } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface ActivityTimelineProps {
  events: ActivityEvent[];
}

const getEventIcon = (type: ActivityEvent['type']) => {
  const icons = {
    view: Eye,
    click: MousePointer2,
    message: MessageCircle,
    connection: Users,
    application: Briefcase,
    review: Star
  };
  return icons[type];
};

const getEventColor = (type: ActivityEvent['type']) => {
  const colors = {
    view: 'bg-blue-500/10 text-blue-500',
    click: 'bg-green-500/10 text-green-500',
    message: 'bg-purple-500/10 text-purple-500',
    connection: 'bg-cyan-500/10 text-cyan-500',
    application: 'bg-amber-500/10 text-amber-500',
    review: 'bg-yellow-500/10 text-yellow-500'
  };
  return colors[type];
};

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ events }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Activity Timeline
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-4">
            {events.map((event) => {
              const Icon = getEventIcon(event.type);
              return (
                <div key={event.id} className="flex gap-4 relative">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${getEventColor(event.type)}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm text-foreground">{event.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDistanceToNow(new Date(event.timestamp), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
