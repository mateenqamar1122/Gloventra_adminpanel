import { useState, useRef, useCallback } from 'react';
import { FileText, Upload, X, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';

interface ResumeUploaderProps {
  currentResumeUrl?: string;
  onUpload: (url: string) => void;
  onRemove: () => void;
}

export const ResumeUploader = ({ currentResumeUrl, onUpload, onRemove }: ResumeUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentResumeUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file.type !== 'application/pdf') {
      toast({ title: 'Error', description: 'Please upload a PDF file', variant: 'destructive' });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast({ title: 'Error', description: 'File size must be less than 10MB', variant: 'destructive' });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setPreviewUrl(url);
      onUpload(url);
      toast({ title: 'Success', description: 'Resume uploaded!' });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    setPreviewUrl(null);
    onRemove();
    toast({ title: 'Removed', description: 'Resume removed' });
  };

  return (
    <div className="space-y-4">
      {previewUrl ? (
        <Card>
          <CardContent className="p-4">
            {/* PDF Preview */}
            <div className="border rounded-lg overflow-hidden mb-4">
              <iframe
                src={previewUrl}
                className="w-full h-[400px]"
                title="Resume Preview"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" asChild className="flex-1">
                <a href={previewUrl} download="resume.pdf">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </a>
              </Button>
              <Button variant="destructive" onClick={handleRemove}>
                <X className="h-4 w-4 mr-2" />
                Remove
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all
            ${isDragging 
              ? 'border-primary bg-primary/10' 
              : 'border-input hover:border-primary/50 hover:bg-muted/50'
            }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <FileText className={`h-12 w-12 mx-auto mb-4 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
          <p className="text-lg font-medium text-foreground mb-1">
            {isDragging ? 'Drop your resume here' : 'Drag & drop your resume'}
          </p>
          <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
          <Button variant="outline" type="button">
            <Upload className="h-4 w-4 mr-2" />
            Select PDF
          </Button>
          <p className="text-xs text-muted-foreground mt-4">PDF only, max 10MB</p>
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={handleInputChange}
      />
    </div>
  );
};
