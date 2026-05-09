import { useState, useCallback, useRef } from 'react';
import { toast } from 'sonner';

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url?: string;
  uploadProgress: number;
  status: 'uploading' | 'completed' | 'error' | 'paused';
  error?: string;
}

export interface AssignmentSubmission {
  id?: string;
  assignmentId: string;
  files: UploadedFile[];
  comments: string;
  submittedAt?: Date;
  status: 'draft' | 'submitted' | 'graded';
  grade?: number;
  feedback?: string;
}

export interface UploadConstraints {
  allowedFileTypes: string[];
  maxFileSize: number; // in MB
  maxFiles: number;
}

export interface UseAssignmentUploadOptions {
  assignmentId: string;
  constraints: UploadConstraints;
  autoSave?: boolean;
  onUploadComplete?: (file: UploadedFile) => void;
  onUploadError?: (error: string) => void;
  onSubmissionComplete?: (submission: AssignmentSubmission) => void;
}

export interface UseAssignmentUploadResult {
  files: UploadedFile[];
  submission: AssignmentSubmission | null;
  uploading: boolean;
  error: string | null;

  // File management
  addFiles: (files: FileList | File[]) => Promise<void>;
  removeFile: (fileId: string) => void;
  retryUpload: (fileId: string) => Promise<void>;
  pauseUpload: (fileId: string) => void;
  resumeUpload: (fileId: string) => void;

  // Submission management
  updateComments: (comments: string) => void;
  saveDraft: () => void;
  submitAssignment: () => Promise<void>;
  loadDraft: () => void;

  // Validation
  validateFile: (file: File) => string | null;
  canAddFiles: () => boolean;
  canSubmit: () => boolean;
  getTotalSize: () => number;
  getProgress: () => { uploaded: number; total: number; percentage: number };
}

export const useAssignmentUpload = (options: UseAssignmentUploadOptions): UseAssignmentUploadResult => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [submission, setSubmission] = useState<AssignmentSubmission | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadControllers = useRef<Map<string, AbortController>>(new Map());
  const { assignmentId, constraints, autoSave = true } = options;

  // Validate file against constraints
  const validateFile = useCallback((file: File): string | null => {
    // Check file type
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    const isTypeAllowed = constraints.allowedFileTypes.some(type =>
      type === fileExtension ||
      file.type.includes(type.replace('.', '')) ||
      type === '*'
    );

    if (!isTypeAllowed) {
      return `File type not allowed. Allowed types: ${constraints.allowedFileTypes.join(', ')}`;
    }

    // Check file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > constraints.maxFileSize) {
      return `File size exceeds ${constraints.maxFileSize}MB limit (current: ${fileSizeMB.toFixed(2)}MB)`;
    }

    // Check max files
    if (files.length >= constraints.maxFiles) {
      return `Maximum ${constraints.maxFiles} files allowed`;
    }

    return null;
  }, [files.length, constraints]);

  // Check if more files can be added
  const canAddFiles = useCallback(() => {
    return files.length < constraints.maxFiles;
  }, [files.length, constraints.maxFiles]);

  // Check if assignment can be submitted
  const canSubmit = useCallback(() => {
    const completedFiles = files.filter(f => f.status === 'completed');
    return completedFiles.length > 0 && !uploading;
  }, [files, uploading]);

  // Get total size of all files
  const getTotalSize = useCallback(() => {
    return files.reduce((total, file) => total + file.size, 0);
  }, [files]);

  // Get upload progress
  const getProgress = useCallback(() => {
    const total = files.length;
    const uploaded = files.filter(f => f.status === 'completed').length;
    const percentage = total > 0 ? Math.round((uploaded / total) * 100) : 0;

    return { uploaded, total, percentage };
  }, [files]);

  // Simulate file upload with progress
  const uploadFile = useCallback(async (file: File): Promise<UploadedFile> => {
    const fileId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const controller = new AbortController();
    uploadControllers.current.set(fileId, controller);

    const uploadedFile: UploadedFile = {
      id: fileId,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadProgress: 0,
      status: 'uploading'
    };

    setFiles(prev => [...prev, uploadedFile]);

    try {
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        // Check if upload was aborted
        if (controller.signal.aborted) {
          throw new Error('Upload cancelled');
        }

        await new Promise(resolve => setTimeout(resolve, 200));

        setFiles(prev => prev.map(f =>
          f.id === fileId
            ? { ...f, uploadProgress: progress }
            : f
        ));
      }

      // Simulate server response with file URL
      const uploadUrl = `https://example.com/uploads/${fileId}/${encodeURIComponent(file.name)}`;

      const completedFile: UploadedFile = {
        ...uploadedFile,
        url: uploadUrl,
        status: 'completed',
        uploadProgress: 100
      };

      setFiles(prev => prev.map(f =>
        f.id === fileId ? completedFile : f
      ));

      uploadControllers.current.delete(fileId);
      options.onUploadComplete?.(completedFile);

      return completedFile;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed';

      setFiles(prev => prev.map(f =>
        f.id === fileId
          ? { ...f, status: 'error', error: errorMessage }
          : f
      ));

      uploadControllers.current.delete(fileId);
      options.onUploadError?.(errorMessage);
      throw err;
    }
  }, [options]);

  // Add files for upload
  const addFiles = useCallback(async (fileList: FileList | File[]) => {
    const fileArray = Array.from(fileList);
    setError(null);
    setUploading(true);

    try {
      for (const file of fileArray) {
        const validationError = validateFile(file);
        if (validationError) {
          toast.error(validationError);
          continue;
        }

        await uploadFile(file);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setUploading(false);
    }
  }, [validateFile, uploadFile]);

  // Remove a file
  const removeFile = useCallback((fileId: string) => {
    // Cancel ongoing upload if exists
    const controller = uploadControllers.current.get(fileId);
    if (controller) {
      controller.abort();
      uploadControllers.current.delete(fileId);
    }

    setFiles(prev => prev.filter(f => f.id !== fileId));
  }, []);

  // Retry failed upload
  const retryUpload = useCallback(async (fileId: string) => {
    const fileToRetry = files.find(f => f.id === fileId);
    if (!fileToRetry || fileToRetry.status !== 'error') return;

    setFiles(prev => prev.map(f =>
      f.id === fileId
        ? { ...f, status: 'uploading', uploadProgress: 0, error: undefined }
        : f
    ));

    try {
      setUploading(true);
      // In a real app, you would re-upload the original file
      // For simulation, we'll just run the upload process again
      await new Promise(resolve => setTimeout(resolve, 100));

      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));

        setFiles(prev => prev.map(f =>
          f.id === fileId
            ? { ...f, uploadProgress: progress }
            : f
        ));
      }

      setFiles(prev => prev.map(f =>
        f.id === fileId
          ? { ...f, status: 'completed', uploadProgress: 100, url: `https://example.com/uploads/${fileId}` }
          : f
      ));

      toast.success('File uploaded successfully');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Retry failed';
      setFiles(prev => prev.map(f =>
        f.id === fileId
          ? { ...f, status: 'error', error: errorMessage }
          : f
      ));
      toast.error(errorMessage);
    } finally {
      setUploading(false);
    }
  }, [files]);

  // Pause upload
  const pauseUpload = useCallback((fileId: string) => {
    const controller = uploadControllers.current.get(fileId);
    if (controller) {
      controller.abort();
      uploadControllers.current.delete(fileId);
    }

    setFiles(prev => prev.map(f =>
      f.id === fileId && f.status === 'uploading'
        ? { ...f, status: 'paused' }
        : f
    ));
  }, []);

  // Resume upload
  const resumeUpload = useCallback(async (fileId: string) => {
    const fileToResume = files.find(f => f.id === fileId);
    if (!fileToResume || fileToResume.status !== 'paused') return;

    // Resume from where it was paused
    const startProgress = fileToResume.uploadProgress;

    setFiles(prev => prev.map(f =>
      f.id === fileId ? { ...f, status: 'uploading' } : f
    ));

    try {
      for (let progress = startProgress; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));

        setFiles(prev => prev.map(f =>
          f.id === fileId
            ? { ...f, uploadProgress: progress }
            : f
        ));
      }

      setFiles(prev => prev.map(f =>
        f.id === fileId
          ? { ...f, status: 'completed', uploadProgress: 100, url: `https://example.com/uploads/${fileId}` }
          : f
      ));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Resume failed';
      setFiles(prev => prev.map(f =>
        f.id === fileId
          ? { ...f, status: 'error', error: errorMessage }
          : f
      ));
    }
  }, [files]);

  // Update comments
  const updateComments = useCallback((comments: string) => {
    setSubmission(prev => ({
      ...prev,
      assignmentId,
      files: files.filter(f => f.status === 'completed'),
      comments,
      status: 'draft'
    }));
  }, [assignmentId, files]);

  // Save draft
  const saveDraft = useCallback(() => {
    if (!submission) return;

    const draftKey = `assignment_draft_${assignmentId}`;
    const draftData = {
      ...submission,
      files: files.filter(f => f.status === 'completed'),
      lastSaved: new Date()
    };

    localStorage.setItem(draftKey, JSON.stringify(draftData));
    toast.success('Draft saved');
  }, [assignmentId, submission, files]);

  // Load draft
  const loadDraft = useCallback(() => {
    const draftKey = `assignment_draft_${assignmentId}`;
    const savedDraft = localStorage.getItem(draftKey);

    if (savedDraft) {
      try {
        const draftData = JSON.parse(savedDraft);
        setSubmission(draftData);
        setFiles(draftData.files || []);
        toast.success('Draft loaded');
      } catch (err) {
        toast.error('Failed to load draft');
      }
    }
  }, [assignmentId]);

  // Submit assignment
  const submitAssignment = useCallback(async () => {
    if (!canSubmit()) {
      throw new Error('Cannot submit assignment');
    }

    const completedFiles = files.filter(f => f.status === 'completed');

    const finalSubmission: AssignmentSubmission = {
      id: Date.now().toString(),
      assignmentId,
      files: completedFiles,
      comments: submission?.comments || '',
      submittedAt: new Date(),
      status: 'submitted'
    };

    try {
      // Simulate API submission
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Clear draft
      const draftKey = `assignment_draft_${assignmentId}`;
      localStorage.removeItem(draftKey);

      setSubmission(finalSubmission);
      options.onSubmissionComplete?.(finalSubmission);
      toast.success('Assignment submitted successfully!');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Submission failed';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    }
  }, [assignmentId, files, submission, canSubmit, options]);

  // Auto-save draft
  useCallback(() => {
    if (autoSave && submission && files.some(f => f.status === 'completed')) {
      const timer = setTimeout(saveDraft, 3000);
      return () => clearTimeout(timer);
    }
  }, [submission, files, autoSave, saveDraft]);

  return {
    files,
    submission,
    uploading,
    error,
    addFiles,
    removeFile,
    retryUpload,
    pauseUpload,
    resumeUpload,
    updateComments,
    saveDraft,
    submitAssignment,
    loadDraft,
    validateFile,
    canAddFiles,
    canSubmit,
    getTotalSize,
    getProgress
  };
};
