import React from 'react';
import {
  FileText,
  Clock,
  Calendar,
  Target,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Timer,
  Star
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface Assignment {
  id: string;
  title: string;
  description: string;
  instructions: string;
  dueDate: Date;
  maxPoints: number;
  allowedFileTypes: string[];
  maxFileSize: number; // in MB
  maxFiles: number;
  rubric?: string;
  learningObjectives?: string[];
  requirements?: string[];
  submissionGuidelines?: string[];
}

interface Submission {
  id?: string;
  assignmentId: string;
  submittedAt?: Date;
  status: 'draft' | 'submitted' | 'graded';
  grade?: number;
  feedback?: string;
}

interface AssignmentInstructionsProps {
  assignment: Assignment;
  submission?: Submission;
  timeRemaining?: number; // seconds until due date
  className?: string;
}

export const AssignmentInstructions: React.FC<AssignmentInstructionsProps> = ({
  assignment,
  submission,
  timeRemaining,
  className
}) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const formatTimeRemaining = (seconds: number) => {
    if (seconds <= 0) return 'Past due';

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''}, ${hours} hour${hours !== 1 ? 's' : ''}`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''}, ${minutes} minute${minutes !== 1 ? 's' : ''}`;
    } else {
      return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
    }
  };

  const getStatusInfo = () => {
    if (!submission) {
      return {
        status: 'Not Started',
        color: 'text-gray-600',
        bgColor: 'bg-gray-100',
        icon: AlertTriangle
      };
    }

    switch (submission.status) {
      case 'draft':
        return {
          status: 'Draft Saved',
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
          icon: Clock
        };
      case 'submitted':
        return {
          status: 'Submitted',
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          icon: CheckCircle
        };
      case 'graded':
        return {
          status: 'Graded',
          color: 'text-purple-600',
          bgColor: 'bg-purple-100',
          icon: Star
        };
      default:
        return {
          status: 'Pending',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100',
          icon: Timer
        };
    }
  };

  const statusInfo = getStatusInfo();
  const StatusIcon = statusInfo.icon;
  const isOverdue = timeRemaining !== undefined && timeRemaining <= 0;

  return (
    <div className={cn("space-y-6", className)}>
      {/* Assignment Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-2xl">{assignment.title}</CardTitle>
              <p className="text-muted-foreground">{assignment.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className={cn(
                "flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium",
                statusInfo.bgColor,
                statusInfo.color
              )}>
                <StatusIcon className="h-4 w-4" />
                {statusInfo.status}
              </div>
              {submission?.grade !== undefined && (
                <Badge variant="outline" className="gap-1">
                  <Star className="h-3 w-3" />
                  {submission.grade}/{assignment.maxPoints} pts
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Due Date & Timer */}
      <Card>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="font-medium">Due Date</p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(assignment.dueDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Timer className="h-8 w-8 text-primary" />
              <div>
                <p className="font-medium">Time Remaining</p>
                <p className={cn(
                  "text-sm font-medium",
                  isOverdue ? "text-red-600" : "text-green-600"
                )}>
                  {timeRemaining !== undefined ? formatTimeRemaining(timeRemaining) : 'Loading...'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-primary" />
              <div>
                <p className="font-medium">Points</p>
                <p className="text-sm text-muted-foreground">
                  {assignment.maxPoints} points
                </p>
              </div>
            </div>
          </div>

          {isOverdue && (
            <Alert className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                This assignment is past due. Late submissions may receive reduced points.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Submission Status */}
      {submission && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Submission Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Status:</span>
                <div className={cn(
                  "flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium",
                  statusInfo.bgColor,
                  statusInfo.color
                )}>
                  <StatusIcon className="h-4 w-4" />
                  {statusInfo.status}
                </div>
              </div>

              {submission.submittedAt && (
                <div className="flex items-center justify-between">
                  <span>Submitted:</span>
                  <span className="font-medium">
                    {formatDate(submission.submittedAt)}
                  </span>
                </div>
              )}

              {submission.grade !== undefined && (
                <div className="flex items-center justify-between">
                  <span>Grade:</span>
                  <Badge variant="outline" className="gap-1">
                    <Star className="h-3 w-3" />
                    {submission.grade}/{assignment.maxPoints} pts
                  </Badge>
                </div>
              )}

              {submission.feedback && (
                <div className="space-y-2">
                  <span className="font-medium">Instructor Feedback:</span>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-sm">{submission.feedback}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Assignment Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Instructions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="prose prose-sm max-w-none">
            <div
              className="text-sm leading-relaxed whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: assignment.instructions }}
            />
          </div>

          {/* Learning Objectives */}
          {assignment.learningObjectives && assignment.learningObjectives.length > 0 && (
            <div className="space-y-3">
              <Separator />
              <h4 className="font-semibold">Learning Objectives</h4>
              <ul className="space-y-1">
                {assignment.learningObjectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Target className="h-3 w-3 mt-0.5 text-primary flex-shrink-0" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requirements */}
          {assignment.requirements && assignment.requirements.length > 0 && (
            <div className="space-y-3">
              <Separator />
              <h4 className="font-semibold">Requirements</h4>
              <ul className="space-y-1">
                {assignment.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-3 w-3 mt-0.5 text-green-600 flex-shrink-0" />
                    <span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Submission Guidelines */}
          {assignment.submissionGuidelines && assignment.submissionGuidelines.length > 0 && (
            <div className="space-y-3">
              <Separator />
              <h4 className="font-semibold">Submission Guidelines</h4>
              <ul className="space-y-1">
                {assignment.submissionGuidelines.map((guideline, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <AlertTriangle className="h-3 w-3 mt-0.5 text-yellow-600 flex-shrink-0" />
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* File Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>Submission Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h5 className="font-medium mb-2">File Types Allowed</h5>
              <div className="flex flex-wrap gap-1">
                {assignment.allowedFileTypes.map((type, index) => (
                  <Badge key={index} variant="outline">
                    {type}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-medium mb-2">File Limits</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>Maximum files: {assignment.maxFiles}</li>
                <li>Maximum size per file: {assignment.maxFileSize}MB</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rubric */}
      {assignment.rubric && (
        <Card>
          <CardHeader>
            <CardTitle>Grading Rubric</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              <div
                className="text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: assignment.rubric }}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
