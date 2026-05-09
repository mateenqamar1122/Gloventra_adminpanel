import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Upload,
  CheckCircle,
  AlertTriangle,
  Menu,
  X,
  Award
} from 'lucide-react';
import { CourseLayout } from '../layout/CourseLayout';
import { AssignmentInstructions } from '../components/AssignmentInstructions';
import { AssignmentUploader } from '../components/AssignmentUploader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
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
  moduleId: string;
  courseId: string;
  order: number;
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

interface AssignmentPageProps {
  className?: string;
}

const AssignmentPage: React.FC<AssignmentPageProps> = ({
  className
}) => {
  const { id: courseId, assignmentId } = useParams<{ id: string; assignmentId: string }>();
  const navigate = useNavigate();

  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showSubmissionSuccess, setShowSubmissionSuccess] = useState(false);

  // Navigation state
  const [previousAssignment, setPreviousAssignment] = useState<Assignment | null>(null);
  const [nextAssignment, setNextAssignment] = useState<Assignment | null>(null);

  // Load assignment data
  useEffect(() => {
    const fetchAssignmentData = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock assignment data
        const mockAssignment: Assignment = {
          id: assignmentId || '1',
          title: 'React Component Design Assignment',
          description: 'Design and implement a reusable React component library with comprehensive documentation and examples.',
          instructions: `<h3>Project Overview</h3>
<p>In this assignment, you will create a comprehensive React component library that demonstrates your understanding of component design principles, reusability patterns, and modern React development practices.</p>

<h3>What You Need to Do:</h3>
<ol>
<li><strong>Component Design:</strong> Create at least 5 different reusable components (e.g., Button, Card, Modal, Form Input, Navigation)</li>
<li><strong>Documentation:</strong> Write comprehensive documentation for each component including props, usage examples, and best practices</li>
<li><strong>Testing:</strong> Include unit tests for all components using Jest and React Testing Library</li>
<li><strong>Storybook Integration:</strong> Set up Storybook to showcase your components with interactive examples</li>
<li><strong>TypeScript:</strong> Use TypeScript for type safety and better developer experience</li>
</ol>

<h3>Technical Requirements:</h3>
<ul>
<li>Use functional components with React Hooks</li>
<li>Implement proper prop validation and default values</li>
<li>Follow accessibility best practices (ARIA labels, keyboard navigation)</li>
<li>Use CSS-in-JS or CSS Modules for styling</li>
<li>Include responsive design considerations</li>
</ul>`,
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
          maxPoints: 100,
          allowedFileTypes: ['.zip', '.rar', '.tar.gz', '.pdf', '.md', '.txt'],
          maxFileSize: 50, // 50MB
          maxFiles: 5,
          rubric: `<h4>Grading Criteria (100 points total):</h4>
<table border="1" style="width: 100%; border-collapse: collapse;">
<tr><th>Criteria</th><th>Excellent (A)</th><th>Good (B)</th><th>Satisfactory (C)</th><th>Needs Work (D/F)</th></tr>
<tr><td><strong>Component Quality (30pts)</strong></td><td>Components are well-designed, reusable, and follow best practices</td><td>Components work well with minor issues</td><td>Components function but lack polish</td><td>Components have significant issues</td></tr>
<tr><td><strong>Documentation (25pts)</strong></td><td>Comprehensive, clear, and helpful documentation</td><td>Good documentation with minor gaps</td><td>Basic documentation present</td><td>Limited or unclear documentation</td></tr>
<tr><td><strong>Code Quality (25pts)</strong></td><td>Clean, well-organized, and follows conventions</td><td>Generally well-written code</td><td>Code works but could be cleaner</td><td>Poor code organization or style</td></tr>
<tr><td><strong>Testing (20pts)</strong></td><td>Comprehensive test coverage with meaningful tests</td><td>Good test coverage</td><td>Basic tests present</td><td>Limited or no testing</td></tr>
</table>`,
          learningObjectives: [
            'Demonstrate proficiency in creating reusable React components',
            'Apply component design patterns and best practices',
            'Implement proper TypeScript types and interfaces',
            'Create comprehensive component documentation',
            'Write effective unit tests for React components',
            'Set up and configure development tools (Storybook, testing)',
            'Follow accessibility and responsive design principles'
          ],
          requirements: [
            'Create at least 5 different reusable components',
            'Include comprehensive documentation for each component',
            'Implement unit tests with at least 80% code coverage',
            'Set up Storybook with interactive examples',
            'Use TypeScript throughout the project',
            'Follow accessibility best practices (WCAG 2.1 AA)',
            'Include a README with setup and usage instructions',
            'Provide a demo application showcasing all components'
          ],
          submissionGuidelines: [
            'Submit your project as a compressed archive (.zip preferred)',
            'Include all source code, tests, and documentation',
            'Ensure your project builds without errors (npm run build)',
            'Include a README with installation and setup instructions',
            'Add comments explaining complex logic or design decisions',
            'Test your submission in a fresh environment before submitting',
            'Keep file names descriptive and follow naming conventions'
          ],
          moduleId: 'module-3',
          courseId: courseId || '1',
          order: 2
        };

        // Mock navigation data
        const mockPrevious: Assignment = {
          id: 'prev-assignment',
          title: 'JavaScript ES6+ Features Exercise',
          description: 'Previous assignment description',
          instructions: '',
          dueDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          maxPoints: 50,
          allowedFileTypes: ['.js', '.html', '.css'],
          maxFileSize: 10,
          maxFiles: 3,
          moduleId: 'module-2',
          courseId: courseId || '1',
          order: 1
        };

        const mockNext: Assignment = {
          id: 'next-assignment',
          title: 'Full-Stack Application Development',
          description: 'Next assignment description',
          instructions: '',
          dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
          maxPoints: 150,
          allowedFileTypes: ['.zip', '.rar'],
          maxFileSize: 100,
          maxFiles: 1,
          moduleId: 'module-4',
          courseId: courseId || '1',
          order: 3
        };

        setAssignment(mockAssignment);
        setPreviousAssignment(mockPrevious);
        setNextAssignment(mockNext);

        // Mock existing submission (optional)
        const mockSubmission: Submission = {
          id: 'submission-1',
          assignmentId: mockAssignment.id,
          files: [],
          comments: '',
          status: 'draft'
        };
        // setSubmission(mockSubmission); // Uncomment to test with existing submission

      } catch (err) {
        setError('Failed to load assignment');
      } finally {
        setLoading(false);
      }
    };

    if (courseId && assignmentId) {
      fetchAssignmentData();
    }
  }, [courseId, assignmentId]);

  // Timer for countdown
  useEffect(() => {
    if (!assignment) return;

    const updateTimer = () => {
      const now = new Date().getTime();
      const dueTime = assignment.dueDate.getTime();
      const remaining = Math.max(0, Math.floor((dueTime - now) / 1000));
      setTimeRemaining(remaining);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [assignment]);

  const handleSubmission = async (newSubmission: Submission) => {
    try {
      // Here you would typically send the submission to your backend
      console.log('Submitting assignment:', newSubmission);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Update local state
      setSubmission({
        ...newSubmission,
        status: 'submitted',
        submittedAt: new Date()
      });

      setShowSubmissionSuccess(true);
      setTimeout(() => setShowSubmissionSuccess(false), 5000);
    } catch (error) {
      console.error('Submission failed:', error);
      // Handle error (show toast, etc.)
    }
  };

  const handleSaveDraft = (draft: Submission) => {
    console.log('Saving draft:', draft);
    setSubmission(draft);
    // Save to localStorage or send to backend
    localStorage.setItem(`assignment_draft_${assignmentId}`, JSON.stringify(draft));
  };

  const handleBackToCourse = () => {
    navigate(`/course/${courseId}`);
  };

  const handlePreviousAssignment = () => {
    if (previousAssignment) {
      navigate(`/course/${courseId}/assignment/${previousAssignment.id}`);
    }
  };

  const handleNextAssignment = () => {
    if (nextAssignment) {
      navigate(`/course/${courseId}/assignment/${nextAssignment.id}`);
    }
  };

  const formatTime = (seconds: number) => {
    if (seconds <= 0) return 'Past due';

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !assignment) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert>
          <AlertDescription>
            {error || 'Assignment not found'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const isOverdue = timeRemaining !== null && timeRemaining <= 0;
  const isSubmitted = submission?.status === 'submitted' || submission?.status === 'graded';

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
              <h1 className="font-semibold text-lg truncate">{assignment.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  <span>{assignment.maxPoints} points</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span className={isOverdue ? "text-red-600 font-medium" : ""}>
                    Due: {timeRemaining !== null ? formatTime(timeRemaining) : 'Loading...'}
                  </span>
                </div>
                {isSubmitted && (
                  <Badge variant="secondary" className="gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Submitted
                  </Badge>
                )}
                {isOverdue && !isSubmitted && (
                  <Badge variant="destructive" className="gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Overdue
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Sheet open={showSidebar} onOpenChange={setShowSidebar}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Menu className="h-4 w-4" />
                    Course Info
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-96">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold">Assignment Info</h2>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowSidebar(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Points:</span>
                            <span className="font-medium">{assignment.maxPoints}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Max Files:</span>
                            <span className="font-medium">{assignment.maxFiles}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Max Size:</span>
                            <span className="font-medium">{assignment.maxFileSize}MB</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Status:</span>
                            <Badge variant={isSubmitted ? "secondary" : isOverdue ? "destructive" : "default"}>
                              {isSubmitted ? "Submitted" : isOverdue ? "Overdue" : "Open"}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Navigation */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Navigation</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {previousAssignment && (
                          <Button
                            variant="outline"
                            className="w-full justify-start gap-2"
                            onClick={handlePreviousAssignment}
                          >
                            <ChevronLeft className="h-4 w-4" />
                            <div className="text-left truncate">
                              <div className="text-xs text-muted-foreground">Previous</div>
                              <div className="font-medium truncate">
                                {previousAssignment.title}
                              </div>
                            </div>
                          </Button>
                        )}

                        {nextAssignment && (
                          <Button
                            className="w-full justify-start gap-2"
                            onClick={handleNextAssignment}
                          >
                            <div className="text-left truncate">
                              <div className="text-xs opacity-90">Next</div>
                              <div className="font-medium truncate">
                                {nextAssignment.title}
                              </div>
                            </div>
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSubmissionSuccess && (
        <div className="border-b bg-green-50 border-green-200">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center gap-2 text-green-800">
              <Award className="h-5 w-5" />
              <span className="font-medium">Assignment submitted successfully!</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="instructions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="instructions" className="gap-2">
              <FileText className="h-4 w-4" />
              Instructions
            </TabsTrigger>
            <TabsTrigger value="submission" className="gap-2">
              <Upload className="h-4 w-4" />
              Submission
            </TabsTrigger>
          </TabsList>

          <TabsContent value="instructions">
            <AssignmentInstructions
              assignment={assignment}
              submission={submission}
              timeRemaining={timeRemaining}
            />
          </TabsContent>

          <TabsContent value="submission">
            <AssignmentUploader
              assignment={assignment}
              existingSubmission={submission}
              onSubmit={handleSubmission}
              onSaveDraft={handleSaveDraft}
              disabled={false}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
    </CourseLayout>
  );
};

export default AssignmentPage;
