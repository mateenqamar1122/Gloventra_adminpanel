import React from 'react';
import { CommunityEvent, GroupRule } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, Shield, Video, MessageSquare, Presentation, HelpCircle } from 'lucide-react';

interface CommunitySidebarProps {
  events: CommunityEvent[];
  rules: GroupRule[];
}

export const CommunitySidebar: React.FC<CommunitySidebarProps> = ({ events, rules }) => {
  const getEventIcon = (type: CommunityEvent['type']) => {
    switch (type) {
      case 'webinar':
        return Video;
      case 'meetup':
        return Users;
      case 'workshop':
        return Presentation;
      case 'ama':
        return HelpCircle;
      default:
        return Calendar;
    }
  };

  const getEventColor = (type: CommunityEvent['type']) => {
    switch (type) {
      case 'webinar':
        return 'bg-blue-500/10 text-blue-600';
      case 'meetup':
        return 'bg-emerald-500/10 text-emerald-600';
      case 'workshop':
        return 'bg-purple-500/10 text-purple-600';
      case 'ama':
        return 'bg-amber-500/10 text-amber-600';
      default:
        return 'bg-muted';
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Upcoming Events */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="w-5 h-5" />
            Upcoming Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {events.slice(0, 4).map((event) => {
            const Icon = getEventIcon(event.type);
            return (
              <div
                key={event.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
              >
                <div className={`p-2 rounded-lg ${getEventColor(event.type)}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{event.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(event.date)} at {event.time}
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    <span>{event.attendees} attending</span>
                  </div>
                </div>
              </div>
            );
          })}
          <Button variant="outline" className="w-full" size="sm">
            View All Events
          </Button>
        </CardContent>
      </Card>

      {/* Group Rules */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Shield className="w-5 h-5" />
            Community Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {rules.map((rule, index) => (
            <div key={rule.id} className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="w-6 h-6 p-0 flex items-center justify-center rounded-full">
                  {index + 1}
                </Badge>
                <span className="font-medium text-sm">{rule.title}</span>
              </div>
              <p className="text-xs text-muted-foreground pl-8">{rule.description}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Community Stats */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="w-5 h-5" />
            Community Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-primary">12.5k</p>
              <p className="text-xs text-muted-foreground">Members</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-primary">1.2k</p>
              <p className="text-xs text-muted-foreground">Online Now</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-primary">543</p>
              <p className="text-xs text-muted-foreground">Posts Today</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold text-primary">89%</p>
              <p className="text-xs text-muted-foreground">Response Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
