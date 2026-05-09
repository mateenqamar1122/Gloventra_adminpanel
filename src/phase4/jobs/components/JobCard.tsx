import React from 'react';
import { Job } from '../types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bookmark, MapPin, Clock, Users, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface JobCardProps {
  job: Job;
  isBookmarked: boolean;
  onBookmarkToggle: () => void;
  onClick: () => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isBookmarked,
  onBookmarkToggle,
  onClick,
}) => {
  const formatSalary = () => {
    const { min, max, currency, period } = job.salary;
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    });

    if (period === 'hourly') {
      return `${formatter.format(min)} - ${formatter.format(max)}/hr`;
    }
    if (period === 'monthly') {
      return `${formatter.format(min)} - ${formatter.format(max)}/mo`;
    }
    return `${formatter.format(min)} - ${formatter.format(max)}/yr`;
  };

  const getTypeColor = () => {
    switch (job.type) {
      case 'full-time':
        return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
      case 'part-time':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'contract':
        return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
      case 'internship':
        return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
      case 'freelance':
        return 'bg-pink-500/10 text-pink-600 border-pink-500/20';
      default:
        return '';
    }
  };

  const daysAgo = () => {
    const posted = new Date(job.postedAt);
    const now = new Date();
    const diff = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return `${diff} days ago`;
  };

  return (
    <Card
      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1"
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          {/* Company Logo */}
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-muted flex-shrink-0 border">
            <img
              src={job.company.logo}
              alt={job.company.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company.name)}&background=6366f1&color=fff`;
              }}
            />
          </div>

          {/* Job Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {job.title}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
                  <Building2 className="w-4 h-4" />
                  <span>{job.company.name}</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="flex-shrink-0 -mt-1 -mr-2"
                onClick={(e) => {
                  e.stopPropagation();
                  onBookmarkToggle();
                }}
              >
                <Bookmark
                  className={cn(
                    'w-5 h-5 transition-colors',
                    isBookmarked ? 'fill-primary text-primary' : 'text-muted-foreground'
                  )}
                />
              </Button>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{daysAgo()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{job.applicants} applicants</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge variant="outline" className={cn('capitalize', getTypeColor())}>
                {job.type.replace('-', ' ')}
              </Badge>
              {job.remote && (
                <Badge variant="outline" className="bg-sky-500/10 text-sky-600 border-sky-500/20">
                  Remote
                </Badge>
              )}
              {job.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Salary */}
            <div className="mt-4 pt-3 border-t flex items-center justify-between">
              <span className="text-lg font-semibold text-primary">{formatSalary()}</span>
              <span className="text-xs text-muted-foreground capitalize">
                {job.experience.replace('-', ' ')} level
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
