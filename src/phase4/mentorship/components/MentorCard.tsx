import React from 'react';
import { Mentor } from '../types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Clock, MessageSquare, Building2 } from 'lucide-react';

interface MentorCardProps {
  mentor: Mentor;
  onClick: () => void;
}

export const MentorCard: React.FC<MentorCardProps> = ({ mentor, onClick }) => {
  return (
    <Card
      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 overflow-hidden"
      onClick={onClick}
    >
      <CardContent className="p-0">
        {/* Header with gradient */}
        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-6 pb-4">
          <div className="flex items-start gap-4">
            <div className="relative">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-background shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.name)}&background=6366f1&color=fff`;
                }}
              />
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-4 h-4 rounded-full border-2 border-background" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                {mentor.name}
              </h3>
              <p className="text-sm text-muted-foreground">{mentor.title}</p>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                <Building2 className="w-3 h-3" />
                <span>{mentor.company}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 pt-4 space-y-4">
          {/* Rating & Stats */}
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{mentor.rating}</span>
              <span className="text-muted-foreground">({mentor.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MessageSquare className="w-4 h-4" />
              <span>{mentor.sessionsCompleted} sessions</span>
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5">
            {mentor.skills.slice(0, 4).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs font-normal">
                {skill}
              </Badge>
            ))}
          </div>

          {/* Price & CTA */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div>
              <span className="text-2xl font-bold text-primary">
                ${mentor.hourlyRate}
              </span>
              <span className="text-sm text-muted-foreground">/hour</span>
            </div>
            <Button size="sm" onClick={(e) => { e.stopPropagation(); onClick(); }}>
              View Profile
            </Button>
          </div>

          {/* Response time */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>Usually responds {mentor.responseTime}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
