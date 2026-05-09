import React from 'react';
import { JobApplication } from '../types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, FileText, Building2, Calendar, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ApplicationsTableProps {
  applications: JobApplication[];
  onViewJob: (jobId: string) => void;
}

export const ApplicationsTable: React.FC<ApplicationsTableProps> = ({
  applications,
  onViewJob,
}) => {
  const getStatusBadge = (status: JobApplication['status']) => {
    const configs = {
      submitted: {
        label: 'Submitted',
        className: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      },
      reviewing: {
        label: 'Under Review',
        className: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      },
      interview: {
        label: 'Interview',
        className: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
      },
      rejected: {
        label: 'Rejected',
        className: 'bg-red-500/10 text-red-600 border-red-500/20',
      },
      hired: {
        label: 'Hired',
        className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      },
    };
    const config = configs[status];
    return (
      <Badge variant="outline" className={cn('capitalize font-medium', config.className)}>
        {config.label}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (applications.length === 0) {
    return (
      <div className="text-center py-12 bg-muted/30 rounded-lg">
        <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-2">No applications yet</h3>
        <p className="text-muted-foreground mb-4">
          Start applying to jobs to track your progress here
        </p>
        <Button onClick={() => onViewJob('')}>Browse Jobs</Button>
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[300px]">Job</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Applied Date</TableHead>
            <TableHead>Resume Used</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((application) => (
            <TableRow key={application.id} className="group">
              <TableCell>
                <div className="font-medium">{application.job.title}</div>
                <div className="text-sm text-muted-foreground flex items-center gap-1">
                  <span className="capitalize">{application.job.type.replace('-', ' ')}</span>
                  {application.job.remote && (
                    <>
                      <span>•</span>
                      <span>Remote</span>
                    </>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={application.job.company.logo}
                      alt={application.job.company.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(application.job.company.name)}&background=6366f1&color=fff`;
                      }}
                    />
                  </div>
                  <span>{application.job.company.name}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {formatDate(application.appliedAt)}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5 text-sm">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="truncate max-w-[120px]">{application.resumeName}</span>
                </div>
              </TableCell>
              <TableCell>{getStatusBadge(application.status)}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewJob(application.jobId)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
