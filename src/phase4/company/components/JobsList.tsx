import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Briefcase, MapPin, Users, MoreVertical, Play, Pause, XCircle } from 'lucide-react';
import { JobPosting } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface JobsListProps {
  jobs: JobPosting[];
  onStatusUpdate: (jobId: string, status: JobPosting['status']) => void;
}

const statusColors: Record<JobPosting['status'], string> = {
  active: 'bg-green-500/10 text-green-500 border-green-500/30',
  paused: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30',
  closed: 'bg-red-500/10 text-red-500 border-red-500/30'
};

export const JobsList: React.FC<JobsListProps> = ({ jobs, onStatusUpdate }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Briefcase className="w-5 h-5" />
          Your Job Postings
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="flex items-center justify-between p-4 rounded-lg border bg-card hover:shadow-sm transition-shadow"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{job.title}</h3>
                  <Badge variant="outline" className={statusColors[job.status]}>
                    {job.status}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    {job.type.replace('-', ' ')}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {job.location}
                  </span>
                  <span>{job.salary}</span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {job.applicantsCount} applicants
                  </span>
                  <span>
                    Posted {formatDistanceToNow(new Date(job.postedAt), { addSuffix: true })}
                  </span>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {job.status !== 'active' && (
                    <DropdownMenuItem onClick={() => onStatusUpdate(job.id, 'active')}>
                      <Play className="w-4 h-4 mr-2" />
                      Activate
                    </DropdownMenuItem>
                  )}
                  {job.status === 'active' && (
                    <DropdownMenuItem onClick={() => onStatusUpdate(job.id, 'paused')}>
                      <Pause className="w-4 h-4 mr-2" />
                      Pause
                    </DropdownMenuItem>
                  )}
                  {job.status !== 'closed' && (
                    <DropdownMenuItem
                      onClick={() => onStatusUpdate(job.id, 'closed')}
                      className="text-destructive"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Close
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
          {jobs.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No job postings yet. Create your first job posting above.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
