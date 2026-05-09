import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  BookOpen,
  Target,
  Menu,
  X
} from 'lucide-react';
import { CourseLayout } from '../layout/CourseLayout';
import { QuizEngine } from '../components/QuizEngine';
import { QuizAttempt } from '../components/QuizResults';
import { Question } from '../components/QuizQuestion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface Quiz {
  id: string;
  title: string;
  description: string;
  instructions?: string;
  questions: Question[];
  timeLimit?: number;
  passingScore: number;
  maxAttempts?: number;
  showResultsAfterSubmit: boolean;
  shuffleQuestions?: boolean;
  allowReview?: boolean;
  moduleId: string;
  courseId: string;
  order: number;
}

interface QuizPageProps {
  className?: string;
}

const QuizPage: React.FC<QuizPageProps> = ({
  className
}) => {
  const { id: courseId, quizId } = useParams<{ id: string; quizId: string }>();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSidebar, setShowSidebar] = useState(false);

  // Navigation state
  const [previousQuiz, setPreviousQuiz] = useState<Quiz | null>(null);
  const [nextQuiz, setNextQuiz] = useState<Quiz | null>(null);

  // Load quiz data
  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock quiz data with comprehensive questions
        const mockQuiz: Quiz = {
          id: quizId || '1',
          title: 'Gloventra Platform Knowledge Check',
          description: 'Test your understanding of the Gloventra platform, seller policies, and best practices for business success.',
          instructions: 'Read each question carefully. Some questions may have multiple correct answers. You have 20 minutes to complete this quiz.',
          questions: [
            {
              id: 'q1',
              type: 'single-choice',
              question: 'What is the main benefit of using Gloventra for your business?',
              explanation: 'Gloventra provides a comprehensive marketplace platform that connects sellers with buyers globally, offering tools for inventory management, customer service, and business growth.',
              options: [
                { id: 'q1_a', text: 'Access to global marketplace and customers', isCorrect: true },
                { id: 'q1_b', text: 'Free website hosting services', isCorrect: false },
                { id: 'q1_c', text: 'Social media management tools', isCorrect: false },
                { id: 'q1_d', text: 'Email marketing automation', isCorrect: false }
              ],
              points: 10
            },
            {
              id: 'q2',
              type: 'multiple-choice',
              question: 'Which of the following are React Hooks? (Select all that apply)',
              explanation: 'useState and useEffect are built-in React Hooks. useState manages component state, while useEffect handles side effects. onClick is an event handler, and render() is a class component method.',
              options: [
                { id: 'q2_a', text: 'useState', isCorrect: true },
                { id: 'q2_b', text: 'useEffect', isCorrect: true },
                { id: 'q2_c', text: 'onClick', isCorrect: false },
                { id: 'q2_d', text: 'render()', isCorrect: false }
              ],
              points: 15
            },
            {
              id: 'q3',
              type: 'single-choice',
              question: 'What does JSX stand for?',
              explanation: 'JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.',
              options: [
                { id: 'q3_a', text: 'JavaScript XML', isCorrect: true },
                { id: 'q3_b', text: 'JavaScript Extension', isCorrect: false },
                { id: 'q3_c', text: 'Java Syntax Extension', isCorrect: false },
                { id: 'q3_d', text: 'JavaScript eXecutable', isCorrect: false }
              ],
              points: 10
            },
            {
              id: 'q4',
              type: 'true-false',
              question: 'Props in React are mutable (can be changed).',
              explanation: 'Props in React are immutable. They are read-only and should not be modified by the receiving component. If you need to change data, you should use state instead.',
              options: [
                { id: 'q4_a', text: 'True', isCorrect: false },
                { id: 'q4_b', text: 'False', isCorrect: true }
              ],
              points: 10
            },
            {
              id: 'q5',
              type: 'single-choice',
              question: 'Which method is used to update state in a functional component?',
              explanation: 'In functional components, you use the setter function returned by the useState Hook to update state. setState is used in class components.',
              options: [
                { id: 'q5_a', text: 'this.setState()', isCorrect: false },
                { id: 'q5_b', text: 'useState setter function', isCorrect: true },
                { id: 'q5_c', text: 'this.state =', isCorrect: false },
                { id: 'q5_d', text: 'updateState()', isCorrect: false }
              ],
              points: 10
            },
            {
              id: 'q6',
              type: 'multiple-choice',
              question: 'What are the benefits of using React? (Select all that apply)',
              explanation: 'React provides component reusability, virtual DOM for better performance, and a large ecosystem. It does not automatically handle backend operations.',
              options: [
                { id: 'q6_a', text: 'Component reusability', isCorrect: true },
                { id: 'q6_b', text: 'Virtual DOM for better performance', isCorrect: true },
                { id: 'q6_c', text: 'Automatic backend integration', isCorrect: false },
                { id: 'q6_d', text: 'Large ecosystem and community', isCorrect: true }
              ],
              points: 15
            }
          ],
          timeLimit: 30, // 30 minutes
          passingScore: 70,
          maxAttempts: 3,
          showResultsAfterSubmit: true,
          shuffleQuestions: false,
          allowReview: true,
          moduleId: 'module-1',
          courseId: courseId || '1',
          order: 1
        };

        // Mock navigation data
        const mockPrevious: Quiz = {
          id: 'prev-quiz',
          title: 'JavaScript Fundamentals Quiz',
          description: 'Previous quiz description',
          questions: [],
          timeLimit: 20,
          passingScore: 70,
          showResultsAfterSubmit: true,
          moduleId: 'module-1',
          courseId: courseId || '1',
          order: 0
        };

        const mockNext: Quiz = {
          id: 'next-quiz',
          title: 'React Hooks Deep Dive Quiz',
          description: 'Next quiz description',
          questions: [],
          timeLimit: 45,
          passingScore: 75,
          showResultsAfterSubmit: true,
          moduleId: 'module-1',
          courseId: courseId || '1',
          order: 2
        };

        setQuiz(mockQuiz);
        setPreviousQuiz(mockPrevious);
        setNextQuiz(mockNext);

      } catch (err) {
        setError('Failed to load quiz');
      } finally {
        setLoading(false);
      }
    };

    if (courseId && quizId) {
      fetchQuizData();
    }
  }, [courseId, quizId]);

  const handleQuizComplete = (attempt: QuizAttempt) => {
    console.log('Quiz completed:', attempt);
    // Here you could send the attempt data to your backend
  };

  const handleBackToCourse = () => {
    navigate(`/course/${courseId}`);
  };

  const handlePreviousQuiz = () => {
    if (previousQuiz) {
      navigate(`/course/${courseId}/quiz/${previousQuiz.id}`);
    }
  };

  const handleNextQuiz = () => {
    if (nextQuiz) {
      navigate(`/course/${courseId}/quiz/${nextQuiz.id}`);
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

  if (error || !quiz) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert>
          <AlertDescription>
            {error || 'Quiz not found'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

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
              <h1 className="font-semibold text-lg truncate">{quiz.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                  <span>{quiz.questions.length} questions</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{quiz.timeLimit ? formatTime(quiz.timeLimit) : 'No limit'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Target className="h-3 w-3" />
                  <span>{quiz.passingScore}% to pass</span>
                </div>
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
                      <h2 className="text-lg font-semibold">Quiz Information</h2>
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
                        <CardTitle className="text-base">Quiz Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Questions:</span>
                            <span className="font-medium">{quiz.questions.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Time Limit:</span>
                            <span className="font-medium">
                              {quiz.timeLimit ? formatTime(quiz.timeLimit) : 'No limit'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Passing Score:</span>
                            <span className="font-medium">{quiz.passingScore}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Max Attempts:</span>
                            <span className="font-medium">
                              {quiz.maxAttempts || 'Unlimited'}
                            </span>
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
                        {previousQuiz && (
                          <Button
                            variant="outline"
                            className="w-full justify-start gap-2"
                            onClick={handlePreviousQuiz}
                          >
                            <ChevronLeft className="h-4 w-4" />
                            <div className="text-left truncate">
                              <div className="text-xs text-muted-foreground">Previous</div>
                              <div className="font-medium truncate">
                                {previousQuiz.title}
                              </div>
                            </div>
                          </Button>
                        )}

                        {nextQuiz && (
                          <Button
                            className="w-full justify-start gap-2"
                            onClick={handleNextQuiz}
                          >
                            <div className="text-left truncate">
                              <div className="text-xs opacity-90">Next</div>
                              <div className="font-medium truncate">
                                {nextQuiz.title}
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

      {/* Quiz Engine */}
      <div className="container mx-auto px-4 py-6">
        <QuizEngine
          quiz={quiz}
          onComplete={handleQuizComplete}
        />
      </div>
    </div>
    </CourseLayout>
  );
};

export default QuizPage;
