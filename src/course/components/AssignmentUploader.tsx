import React, { useState, useCallback } from 'react';
import {
  Upload,
  File,
  X,
  CheckCircle,
  AlertCircle,
  Download,
  Eye,
  Calendar,
  Clock,
  FileText,
  Image,
  FileVideo,
  Archive
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';

interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  maxPoints: number;
  allowedFileTypes: string[];
  maxFileSize: number; // in MB
  maxFiles: number;
  instructions?: string;
  rubric?: string;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url?: string;
  uploadProgress: number;
  status: 'uploading' | 'completed' | 'error';
}

interface Submission {
  id?: string;
  assignmentId: string;
  files: UploadedFile[];
  comments: string;
  submittedAt?: Date;
  status: 'draft' | 'submitted' | 'graded';
  grade?: number;
  feedback?: string;
}

interface AssignmentUploaderProps {
  assignment: Assignment;
  existingSubmission?: Submission;
  onSubmit: (submission: Submission) => void;
  onSaveDraft?: (submission: Submission) => void;
  className?: string;
  disabled?: boolean;
}

const getFileIcon = (fileType: string) => {
  if (fileType.startsWith('image/')) return Image;
  if (fileType.startsWith('video/')) return FileVideo;
  if (fileType.includes('pdf')) return FileText;
  if (fileType.includes('zip') || fileType.includes('rar')) return Archive;
  return File;
};

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

export const AssignmentUploader: React.FC<AssignmentUploaderProps> = ({
  assignment,
  existingSubmission,
  onSubmit,
  onSaveDraft,
  className,
  disabled = false
}) => {
  const [files, setFiles] = useState<UploadedFile[]>(existingSubmission?.files || []);
  const [comments, setComments] = useState(existingSubmission?.comments || '');
  const [isDragOver, setIsDragOver] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isOverdue = new Date() > assignment.dueDate;
  const canSubmit = !disabled && !isOverdue && files.length > 0;
  const isSubmitted = existingSubmission?.status === 'submitted' || existingSubmission?.status === 'graded';

  const validateFile = (file: File): string | null => {
    // Check file type
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!assignment.allowedFileTypes.some(type =>
      type === fileExtension || file.type.includes(type.replace('.', ''))
    )) {
      return `File type not allowed. Allowed types: ${assignment.allowedFileTypes.join(', ')}`;
    }

    // Check file size
    if (file.size > assignment.maxFileSize * 1024 * 1024) {
      return `File size exceeds ${assignment.maxFileSize}MB limit`;
    }

    // Check max files
    if (files.length >= assignment.maxFiles) {
      return `Maximum ${assignment.maxFiles} files allowed`;
    }

    return null;
  };

  const uploadFile = async (file: File): Promise<UploadedFile> => {
    const uploadedFile: UploadedFile = {
      id: Date.now().toString(),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadProgress: 0,
      status: 'uploading'
    };

    setFiles(prev => [...prev, uploadedFile]);

    try {
      // Simulate file upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setFiles(prev => prev.map(f =>
          f.id === uploadedFile.id
            ? { ...f, uploadProgress: progress }
            : f
        ));
      }

      // In a real app, upload to your server here
      const uploadUrl = `https://example.com/uploads/${uploadedFile.id}`;

      setFiles(prev => prev.map(f =>
        f.id === uploadedFile.id
          ? { ...f, status: 'completed', url: uploadUrl }
          : f
      ));

      return { ...uploadedFile, status: 'completed', url: uploadUrl };
    } catch (error) {
      setFiles(prev => prev.map(f =>
        f.id === uploadedFile.id
          ? { ...f, status: 'error' }
          : f
      ));
      throw error;
    }
  };

  const handleFileSelect = useCallback(async (selectedFiles: FileList | File[]) => {
    const fileArray = Array.from(selectedFiles);

    for (const file of fileArray) {
      const error = validateFile(file);
      if (error) {
        alert(error);
        continue;
      }

      try {
        await uploadFile(file);
      } catch (error) {
        console.error('Upload failed:', error);
      }
    }
  }, [files, assignment]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    if (disabled || isSubmitted) return;

    const droppedFiles = e.dataTransfer.files;
    handleFileSelect(droppedFiles);
  }, [handleFileSelect, disabled, isSubmitted]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled && !isSubmitted) {
      setIsDragOver(true);
    }
  }, [disabled, isSubmitted]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const removeFile = (fileId: string) => {
    if (disabled || isSubmitted) return;
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const handleSubmit = async () => {
    if (!canSubmit) return;

    setIsSubmitting(true);
    try {
      const submission: Submission = {
        id: existingSubmission?.id,
        assignmentId: assignment.id,
        files: files.filter(f => f.status === 'completed'),
        comments: comments.trim(),
        submittedAt: new Date(),
        status: 'submitted'
      };

      await onSubmit(submission);
      setShowSubmitDialog(false);
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = () => {
    if (!onSaveDraft) return;

    const draft: Submission = {
      id: existingSubmission?.id,
      assignmentId: assignment.id,
      files: files.filter(f => f.status === 'completed'),
      comments: comments.trim(),
      status: 'draft'
    };

    onSaveDraft(draft);
  };

  const completedFiles = files.filter(f => f.status === 'completed');

  return (
    <div className={cn("space-y-6", className)}>
      {/* Assignment Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            {assignment.title}
            <Badge variant={isOverdue ? "destructive" : isSubmitted ? "secondary" : "default"}>
              {isSubmitted ? existingSubmission?.status : isOverdue ? "Overdue" : "Open"}
            </Badge>
          </CardTitle>
          <div className="space-y-2">
            <p className="text-muted-foreground">{assignment.description}</p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Due: {formatDate(assignment.dueDate)}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Points: {assignment.maxPoints}
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Assignment Instructions */}
      {assignment.instructions && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              {assignment.instructions}
            </div>
          </CardContent>
        </Card>
      )}

      {/* File Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Upload Files</CardTitle>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Allowed types: {assignment.allowedFileTypes.join(', ')}</p>
            <p>Max size: {assignment.maxFileSize}MB per file</p>
            <p>Max files: {assignment.maxFiles}</p>
          </div>
        </CardHeader>
        <CardContent>
          {!disabled && !isSubmitted && (
            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25",
                "hover:border-primary hover:bg-primary/5"
              )}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium mb-2">Drop files here or click to browse</p>
              <p className="text-sm text-muted-foreground mb-4">
                {files.length} / {assignment.maxFiles} files uploaded
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.multiple = true;
                  input.accept = assignment.allowedFileTypes.join(',');
                  input.onchange = (e) => {
                    const target = e.target as HTMLInputElement;
                    if (target.files) {
                      handleFileSelect(target.files);
                    }
                  };
                  input.click();
                }}
              >
                Choose Files
              </Button>
            </div>
          )}

          {/* Uploaded Files */}
          {files.length > 0 && (
            <div className="space-y-3 mt-6">
              <h4 className="font-medium">Uploaded Files</h4>
              {files.map((file) => {
                const FileIcon = getFileIcon(file.type);

                return (
                  <div
                    key={file.id}
                    className="flex items-center gap-3 p-3 border rounded-lg"
                  >
                    <FileIcon className="h-8 w-8 text-muted-foreground flex-shrink-0" />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium truncate">{file.name}</p>
                        <div className="flex items-center gap-2">
                          {file.status === 'completed' && file.url && (
                            <>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => window.open(file.url, '_blank')}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.href = file.url!;
                                  link.download = file.name;
                                  link.click();
                                }}
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                          {!disabled && !isSubmitted && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(file.id)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{formatFileSize(file.size)}</span>
                        {file.status === 'completed' && (
                          <Badge variant="secondary" className="text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Uploaded
                          </Badge>
                        )}
                        {file.status === 'error' && (
                          <Badge variant="destructive" className="text-xs">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Error
                          </Badge>
                        )}
                      </div>

                      {file.status === 'uploading' && (
                        <Progress value={file.uploadProgress} className="mt-2 h-1" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Comments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Comments (Optional)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="comments">Additional comments for your instructor</Label>
            <Textarea
              id="comments"
              placeholder="Enter any additional comments or notes about your submission..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              disabled={disabled || isSubmitted}
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {/* Existing Submission Info */}
      {existingSubmission?.status === 'graded' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Graded Submission
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Grade:</span>
              <Badge variant="secondary" className="text-lg">
                {existingSubmission.grade} / {assignment.maxPoints}
              </Badge>
            </div>
            {existingSubmission.feedback && (
              <div>
                <Label className="font-medium">Instructor Feedback:</Label>
                <div className="mt-1 p-3 bg-muted rounded-lg">
                  {existingSubmission.feedback}
                </div>
              </div>
            )}
            {existingSubmission.submittedAt && (
              <p className="text-sm text-muted-foreground">
                Submitted: {formatDate(existingSubmission.submittedAt)}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      {!isSubmitted && (
        <div className="flex items-center justify-between">
          <div>
            {onSaveDraft && (
              <Button
                variant="outline"
                onClick={handleSaveDraft}
                disabled={completedFiles.length === 0}
              >
                Save as Draft
              </Button>
            )}
          </div>

          <Button
            onClick={() => setShowSubmitDialog(true)}
            disabled={!canSubmit}
            className="ml-auto"
          >
            {isOverdue ? "Cannot Submit (Overdue)" : "Submit Assignment"}
          </Button>
        </div>
      )}

      {/* Submit Confirmation Dialog */}
      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Submit Assignment?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to submit this assignment? You have uploaded {completedFiles.length} file(s).
              Once submitted, you cannot make changes.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
