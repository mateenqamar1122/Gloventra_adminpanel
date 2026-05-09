import React, { useState } from 'react';
import { Job, SavedResume } from '../types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { FileText, Upload, Check, Loader2, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ApplyModalProps {
  job: Job;
  resumes: SavedResume[];
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (coverNote: string, resumeUrl: string, resumeName: string) => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({
  job,
  resumes,
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [coverNote, setCoverNote] = useState('');
  const [selectedResumeId, setSelectedResumeId] = useState<string>(
    resumes.find((r) => r.isDefault)?.id || resumes[0]?.id || ''
  );
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [useUpload, setUseUpload] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        toast.error('Please upload a PDF file');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setUploadedFile(file);
      setUseUpload(true);
    }
  };

  const handleSubmit = async () => {
    if (!coverNote.trim()) {
      toast.error('Please write a cover note');
      return;
    }

    let resumeUrl: string;
    let resumeName: string;

    if (useUpload && uploadedFile) {
      resumeUrl = URL.createObjectURL(uploadedFile);
      resumeName = uploadedFile.name;
    } else if (selectedResumeId) {
      const selectedResume = resumes.find((r) => r.id === selectedResumeId);
      if (!selectedResume) {
        toast.error('Please select a resume');
        return;
      }
      resumeUrl = selectedResume.url;
      resumeName = selectedResume.name;
    } else {
      toast.error('Please select or upload a resume');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    onSubmit(coverNote, resumeUrl, resumeName);
    toast.success('Application submitted successfully!');
    setIsSubmitting(false);
    onClose();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted">
              <img
                src={job.company.logo}
                alt={job.company.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company.name)}&background=6366f1&color=fff`;
                }}
              />
            </div>
            <div>
              <span className="block">Apply to {job.title}</span>
              <span className="text-sm font-normal text-muted-foreground flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                {job.company.name}
              </span>
            </div>
          </DialogTitle>
          <DialogDescription>
            Complete your application by adding a cover note and selecting your resume.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Cover Note */}
          <div className="space-y-2">
            <Label htmlFor="coverNote">Cover Note *</Label>
            <Textarea
              id="coverNote"
              placeholder="Introduce yourself and explain why you're a great fit for this role..."
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              className="min-h-[120px] resize-none"
            />
            <p className="text-xs text-muted-foreground">
              {coverNote.length}/500 characters
            </p>
          </div>

          {/* Resume Selection */}
          <div className="space-y-3">
            <Label>Resume *</Label>
            
            {resumes.length > 0 && (
              <RadioGroup
                value={useUpload ? '' : selectedResumeId}
                onValueChange={(value) => {
                  setSelectedResumeId(value);
                  setUseUpload(false);
                }}
                className="space-y-2"
              >
                {resumes.map((resume) => (
                  <div
                    key={resume.id}
                    className={cn(
                      'flex items-center space-x-3 p-3 rounded-lg border transition-colors cursor-pointer',
                      selectedResumeId === resume.id && !useUpload
                        ? 'border-primary bg-primary/5'
                        : 'hover:bg-muted/50'
                    )}
                    onClick={() => {
                      setSelectedResumeId(resume.id);
                      setUseUpload(false);
                    }}
                  >
                    <RadioGroupItem value={resume.id} id={resume.id} />
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{resume.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(resume.size)} • Uploaded {resume.uploadedAt}
                      </p>
                    </div>
                    {resume.isDefault && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                        Default
                      </span>
                    )}
                  </div>
                ))}
              </RadioGroup>
            )}

            {/* Upload New */}
            <div
              className={cn(
                'relative border-2 border-dashed rounded-lg p-4 transition-colors',
                useUpload && uploadedFile
                  ? 'border-primary bg-primary/5'
                  : 'hover:border-muted-foreground/50'
              )}
            >
              <Input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {uploadedFile && useUpload ? (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Check className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{uploadedFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(uploadedFile.size)}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-2">
                  <Upload className="w-6 h-6 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm font-medium">Upload a new resume</p>
                  <p className="text-xs text-muted-foreground">PDF up to 10MB</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Application'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
