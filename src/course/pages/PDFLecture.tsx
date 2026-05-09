import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FileText,
  Clock,
  CheckCircle,
  Download,
  BookOpen,
  Menu,
  X,
  Award
} from 'lucide-react';
import { CourseLayout } from '../layout/CourseLayout';
import { PDFViewer } from '../components/PDFViewer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface PDFLecture {
  id: string;
  title: string;
  description: string;
  url: string;
  totalPages: number;
  thumbnail?: string;
  moduleId: string;
  courseId: string;
  order: number;
  estimatedReadTime: number; // in minutes
}

interface PDFProgress {
  pdfId: string;
  currentPage: number;
  totalPages: number;
  lastViewedAt: Date;
  isCompleted: boolean;
  completedAt?: Date;
  timeSpent: number;
}

interface PDFLecturePageProps {
  className?: string;
}

const PDFLecturePage: React.FC<PDFLecturePageProps> = ({
  className
}) => {
  const { id: courseId, pdfId } = useParams<{ id: string; pdfId: string }>();
  const navigate = useNavigate();

  const [pdfLecture, setPdfLecture] = useState<PDFLecture | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<PDFProgress | null>(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showCompletionBadge, setShowCompletionBadge] = useState(false);

  // Navigation state
  const [previousLecture, setPreviousLecture] = useState<PDFLecture | null>(null);
  const [nextLecture, setNextLecture] = useState<PDFLecture | null>(null);

  // Load PDF lecture data
  useEffect(() => {
    const fetchPDFData = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock PDF lecture data
        const mockPDFLecture: PDFLecture = {
          id: pdfId || '1',
          title: 'React Component Patterns - Study Guide',
          description: 'Comprehensive study guide covering advanced React component patterns including render props, higher-order components, compound components, and hooks patterns. This document provides detailed examples and best practices for each pattern.',
          url: '/sample-pdf-url.pdf', // Mock PDF URL
          totalPages: 45,
          thumbnail: '/api/placeholder/300/400',
          moduleId: 'module-2',
          courseId: courseId || '1',
          order: 3,
          estimatedReadTime: 30
        };

        // Mock navigation data
        const mockPrevious: PDFLecture = {
          id: 'prev-pdf',
          title: 'JavaScript ES6+ Features Reference',
          description: 'Previous PDF description',
          url: '/prev-pdf.pdf',
          totalPages: 28,
          moduleId: 'module-2',
          courseId: courseId || '1',
          order: 2,
          estimatedReadTime: 20
        };

        const mockNext: PDFLecture = {
          id: 'next-pdf',
          title: 'React Testing Best Practices',
          description: 'Next PDF description',
          url: '/next-pdf.pdf',
          totalPages: 52,
          moduleId: 'module-2',
          courseId: courseId || '1',
          order: 4,
          estimatedReadTime: 35
        };

        setPdfLecture(mockPDFLecture);
        setPreviousLecture(mockPrevious);
        setNextLecture(mockNext);

        // Load saved progress
        const savedProgress = localStorage.getItem(`pdf_progress_${pdfId}`);
        if (savedProgress) {
          setProgress(JSON.parse(savedProgress));
        }

      } catch (err) {
        setError('Failed to load PDF lecture');
      } finally {
        setLoading(false);
      }
    };

    if (courseId && pdfId) {
      fetchPDFData();
    }
  }, [courseId, pdfId]);

  // Handle progress updates from PDFViewer
  const handleProgress = (progressData: PDFProgress) => {
    setProgress(progressData);

    // Show completion badge when first completed
    if (progressData.isCompleted && !progress?.isCompleted) {
      setShowCompletionBadge(true);
      setTimeout(() => setShowCompletionBadge(false), 3000);
    }
  };

  // Handle completion
  const handleComplete = () => {
    console.log('PDF lecture completed');
  };

  // Navigation handlers
  const handleBackToCourse = () => {
    navigate(`/course/${courseId}`);
  };

  const handlePreviousLecture = () => {
    if (previousLecture) {
      navigate(`/course/${courseId}/lecture/${previousLecture.id}`);
    }
  };

  const handleNextLecture = () => {
    if (nextLecture) {
      navigate(`/course/${courseId}/lecture/${nextLecture.id}`);
    }
  };

  // Download handler
  const handleDownload = () => {
    if (pdfLecture) {
      const link = document.createElement('a');
      link.href = pdfLecture.url;
      link.download = `${pdfLecture.title}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !pdfLecture) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert>
          <AlertDescription>
            {error || 'PDF lecture not found'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const progressPercentage = progress
    ? (progress.currentPage / progress.totalPages) * 100
    : 0;

  return (
    <CourseLayout>
      <div className={cn("min-h-screen bg-background", className)}>
        {/* Header */}
        <div className="border-b bg-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackToCourse}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Course
            </Button>

            <div className="flex-1 min-w-0">
              <h1 className="font-semibold text-lg truncate">{pdfLecture.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  <span>{pdfLecture.totalPages} pages</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatTime(pdfLecture.estimatedReadTime)} read</span>
                </div>
                {progress?.isCompleted && (
                  <Badge variant="secondary" className="gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Read
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>

              <Sheet open={showSidebar} onOpenChange={setShowSidebar}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Menu className="h-4 w-4" />
                    Curriculum
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-96">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold">Course Materials</h2>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowSidebar(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Course curriculum and materials will be available here
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3">
            <Progress value={progressPercentage} className="h-1" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>
                {progress ? `Page ${progress.currentPage} of ${progress.totalPages}` : 'Not started'}
              </span>
              <span>{Math.round(progressPercentage)}% complete</span>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Badge Overlay */}
      {showCompletionBadge && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="bg-white p-6 text-center max-w-md">
            <div className="space-y-4">
              <Award className="h-16 w-16 mx-auto text-green-600" />
              <div>
                <h2 className="text-xl font-semibold">Document Completed!</h2>
                <p className="text-muted-foreground">
                  Great job! You've finished reading this document.
                </p>
              </div>
              {nextLecture && (
                <Button onClick={handleNextLecture} className="gap-2">
                  Next Material: {nextLecture.title}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1">
        <div className="grid lg:grid-cols-4 h-[calc(100vh-140px)]">
          {/* PDF Viewer - Takes most of the space */}
          <div className="lg:col-span-3">
            <PDFViewer
              document={{
                id: pdfLecture.id,
                title: pdfLecture.title,
                url: pdfLecture.url,
                totalPages: pdfLecture.totalPages,
                thumbnail: pdfLecture.thumbnail
              }}
              onProgress={handleProgress}
              onComplete={handleComplete}
              initialPage={progress?.currentPage || 1}
              className="h-full"
            />
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block border-l bg-card">
            <div className="p-4 h-full overflow-y-auto space-y-6">
              {/* Document Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">About this Document</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pdfLecture.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Pages:</span>
                      <span className="font-medium">{pdfLecture.totalPages}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Est. Read Time:</span>
                      <span className="font-medium">{formatTime(pdfLecture.estimatedReadTime)}</span>
                    </div>
                    {progress?.timeSpent && (
                      <div className="flex justify-between">
                        <span>Time Spent:</span>
                        <span className="font-medium">
                          {formatTime(Math.round(progress.timeSpent / 60))}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Reading Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Current Page:</span>
                      <span className="font-medium">
                        {progress?.currentPage || 1} of {pdfLecture.totalPages}
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                    <div className="text-xs text-center text-muted-foreground">
                      {Math.round(progressPercentage)}% Complete
                    </div>
                    {progress?.lastViewedAt && (
                      <div className="text-xs text-muted-foreground">
                        Last viewed: {progress.lastViewedAt.toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Navigation */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Navigation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {previousLecture && (
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2"
                      onClick={handlePreviousLecture}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <div className="text-left truncate">
                        <div className="text-xs text-muted-foreground">Previous</div>
                        <div className="font-medium truncate">
                          {previousLecture.title}
                        </div>
                      </div>
                    </Button>
                  )}

                  {nextLecture && (
                    <Button
                      className="w-full justify-start gap-2"
                      onClick={handleNextLecture}
                    >
                      <div className="text-left truncate">
                        <div className="text-xs opacity-90">Next</div>
                        <div className="font-medium truncate">
                          {nextLecture.title}
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    onClick={handleDownload}
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </Button>

                  {!progress?.isCompleted && (
                    <Button
                      variant="outline"
                      className="w-full gap-2"
                      onClick={() => {
                        const mockProgress: PDFProgress = {
                          pdfId: pdfLecture.id,
                          currentPage: pdfLecture.totalPages,
                          totalPages: pdfLecture.totalPages,
                          lastViewedAt: new Date(),
                          isCompleted: true,
                          completedAt: new Date(),
                          timeSpent: progress?.timeSpent || 0
                        };
                        handleProgress(mockProgress);
                      }}
                    >
                      <BookOpen className="h-4 w-4" />
                      Mark as Read
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
    </CourseLayout>
  );
};

export default PDFLecturePage;
