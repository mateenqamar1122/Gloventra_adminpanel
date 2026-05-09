import React, { useState, useEffect, useCallback } from 'react';
import {
  Play,
  Clock,
  AlertTriangle,
  BookOpen,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Save
} from 'lucide-react';
import { QuizQuestion, Question, QuestionAnswer } from './QuizQuestion';
import { QuizResults, QuizAttempt } from './QuizResults';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface Quiz {
  id: string;
  title: string;
  description: string;
  instructions?: string;
  questions: Question[];
  timeLimit?: number; // in minutes
  passingScore: number; // percentage
  maxAttempts?: number;
  showResultsAfterSubmit: boolean;
  shuffleQuestions?: boolean;
  allowReview?: boolean;
}

interface QuizEngineProps {
  quiz: Quiz;
  onComplete?: (attempt: QuizAttempt) => void;
  className?: string;
}

type QuizState = 'instructions' | 'taking' | 'submitted' | 'results' | 'review';

export const QuizEngine: React.FC<QuizEngineProps> = ({
  quiz,
  onComplete,
  className
}) => {
  const [state, setState] = useState<QuizState>('instructions');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, QuestionAnswer>>(new Map());
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [currentAttempt, setCurrentAttempt] = useState<QuizAttempt | null>(null);
  const [previousAttempts, setPreviousAttempts] = useState<QuizAttempt[]>([]);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [autoSaveEnabled] = useState(true);

  // Load saved data on component mount
  useEffect(() => {
    loadSavedData();
  }, [quiz.id]);

  // Timer effect
  useEffect(() => {
    if (state === 'taking' && timeRemaining !== null && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev === null || prev <= 1) {
            // Time's up - auto submit
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [state, timeRemaining]);

  // Auto-save answers
  useEffect(() => {
    if (autoSaveEnabled && state === 'taking' && answers.size > 0) {
      saveAnswersToLocal();
    }
  }, [answers, autoSaveEnabled, state, quiz.id]);

  const loadSavedData = () => {
    // Load previous attempts
    const savedAttempts = localStorage.getItem(`quiz_attempts_${quiz.id}`);
    if (savedAttempts) {
      try {
        const attempts = JSON.parse(savedAttempts).map((a: any) => ({
          ...a,
          startedAt: new Date(a.startedAt),
          completedAt: new Date(a.completedAt)
        }));
        setPreviousAttempts(attempts);
      } catch (error) {
        console.error('Failed to load previous attempts:', error);
      }
    }

    // Load draft answers
    const savedAnswers = localStorage.getItem(`quiz_draft_${quiz.id}`);
    if (savedAnswers) {
      try {
        const answerArray = JSON.parse(savedAnswers);
        const answerMap = new Map();
        answerArray.forEach((answer: QuestionAnswer) => {
          answerMap.set(answer.questionId, answer);
        });
        setAnswers(answerMap);
      } catch (error) {
        console.error('Failed to load draft answers:', error);
      }
    }
  };

  const saveAnswersToLocal = () => {
    const answersArray = Array.from(answers.values());
    localStorage.setItem(`quiz_draft_${quiz.id}`, JSON.stringify(answersArray));
  };

  const clearDraftAnswers = () => {
    localStorage.removeItem(`quiz_draft_${quiz.id}`);
  };

  const saveAttempt = (attempt: QuizAttempt) => {
    const updatedAttempts = [...previousAttempts, attempt];
    setPreviousAttempts(updatedAttempts);
    localStorage.setItem(`quiz_attempts_${quiz.id}`, JSON.stringify(updatedAttempts));
  };

  const startQuiz = () => {
    const now = new Date();
    setStartTime(now);
    setState('taking');
    setCurrentQuestionIndex(0);

    // Set timer if quiz has time limit
    if (quiz.timeLimit) {
      setTimeRemaining(quiz.timeLimit * 60);
    }

    // Clear previous draft answers
    setAnswers(new Map());
    clearDraftAnswers();
  };

  const handleAnswerChange = (answer: QuestionAnswer) => {
    setAnswers(prev => new Map(prev).set(answer.questionId, answer));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < quiz.questions.length) {
      setCurrentQuestionIndex(index);
    }
  };

  const handleSubmitQuiz = useCallback(() => {
    if (!startTime) return;

    const endTime = new Date();
    const totalTimeSpent = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);

    // Calculate score
    let totalScore = 0;
    let totalPossiblePoints = 0;
    const finalAnswers: QuestionAnswer[] = [];

    quiz.questions.forEach(question => {
      totalPossiblePoints += question.points;
      const answer = answers.get(question.id);

      if (answer) {
        totalScore += answer.points || 0;
        finalAnswers.push(answer);
      } else {
        // No answer provided
        finalAnswers.push({
          questionId: question.id,
          selectedOptions: [],
          isCorrect: false,
          points: 0
        });
      }
    });

    const percentage = Math.round((totalScore / totalPossiblePoints) * 100);
    const passed = percentage >= quiz.passingScore;

    const attempt: QuizAttempt = {
      id: `attempt_${Date.now()}`,
      quizId: quiz.id,
      attemptNumber: previousAttempts.length + 1,
      startedAt: startTime,
      completedAt: endTime,
      totalTimeSpent,
      score: totalScore,
      totalPoints: totalPossiblePoints,
      percentage,
      answers: finalAnswers,
      passed
    };

    setCurrentAttempt(attempt);
    saveAttempt(attempt);
    clearDraftAnswers();
    setState(quiz.showResultsAfterSubmit ? 'results' : 'submitted');

    onComplete?.(attempt);
  }, [startTime, answers, quiz, previousAttempts, onComplete]);

  const retakeQuiz = () => {
    setState('instructions');
    setCurrentAttempt(null);
    setAnswers(new Map());
    setTimeRemaining(null);
    setStartTime(null);
    clearDraftAnswers();
  };

  const reviewQuiz = () => {
    setState('review');
    setCurrentQuestionIndex(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getQuestionStatus = (questionId: string) => {
    const answer = answers.get(questionId);
    return answer && answer.selectedOptions.length > 0 ? 'answered' : 'unanswered';
  };

  const answeredCount = quiz.questions.filter(q =>
    getQuestionStatus(q.id) === 'answered'
  ).length;

  const canSubmit = answeredCount === quiz.questions.length;
  const currentQuestion = quiz.questions[currentQuestionIndex];
  const currentAnswer = answers.get(currentQuestion?.id);

  // Instructions State
  if (state === 'instructions') {
    return (
      <div className={cn("max-w-4xl mx-auto space-y-6", className)}>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{quiz.title}</CardTitle>
            {quiz.description && (
              <p className="text-muted-foreground">{quiz.description}</p>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Quiz Info */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">{quiz.questions.length}</div>
                  <div className="text-sm text-muted-foreground">Questions</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">
                    {quiz.timeLimit ? `${quiz.timeLimit} min` : 'No limit'}
                  </div>
                  <div className="text-sm text-muted-foreground">Time Limit</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">{quiz.passingScore}%</div>
                  <div className="text-sm text-muted-foreground">To Pass</div>
                </CardContent>
              </Card>
            </div>

            {/* Instructions */}
            {quiz.instructions && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  {quiz.instructions}
                </AlertDescription>
              </Alert>
            )}

            {/* Previous Attempts */}
            {previousAttempts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Previous Attempts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {previousAttempts.slice(-3).map((attempt) => (
                      <div
                        key={attempt.id}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <Badge variant={attempt.passed ? "default" : "destructive"}>
                            #{attempt.attemptNumber}
                          </Badge>
                          <span className="text-sm">
                            {attempt.percentage}% ({attempt.score}/{attempt.totalPoints})
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {attempt.completedAt.toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Start Button */}
            <div className="text-center">
              <Button onClick={startQuiz} size="lg" className="gap-2">
                <Play className="h-5 w-5" />
                Start Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Taking Quiz State
  if (state === 'taking' || state === 'review') {
    const isReview = state === 'review';

    return (
      <div className={cn("max-w-5xl mx-auto space-y-6", className)}>
        {/* Header */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold">{quiz.title}</h1>
                {isReview && (
                  <Badge variant="outline">Review Mode</Badge>
                )}
              </div>

              <div className="flex items-center gap-4">
                {timeRemaining !== null && timeRemaining > 0 && !isReview && (
                  <div className={cn(
                    "flex items-center gap-2 px-3 py-1 rounded-full",
                    timeRemaining <= 300 ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
                  )}>
                    <Clock className="h-4 w-4" />
                    <span className="font-mono">{formatTime(timeRemaining)}</span>
                  </div>
                )}

                <div className="text-sm text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {quiz.questions.length}
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-4 space-y-2">
              <Progress
                value={((currentQuestionIndex + 1) / quiz.questions.length) * 100}
                className="h-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress: {Math.round(((currentQuestionIndex + 1) / quiz.questions.length) * 100)}%</span>
                <span>Answered: {answeredCount}/{quiz.questions.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3">
            {currentQuestion && (
              <QuizQuestion
                question={currentQuestion}
                questionNumber={currentQuestionIndex + 1}
                totalQuestions={quiz.questions.length}
                answer={currentAnswer}
                onAnswerChange={handleAnswerChange}
                showResults={isReview}
                isSubmitted={isReview}
                timeRemaining={timeRemaining || undefined}
              />
            )}

            {/* Navigation */}
            <Card className="mt-4">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={previousQuestion}
                    disabled={currentQuestionIndex === 0}
                    className="gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>

                  <div className="flex gap-2">
                    {!isReview && (
                      <Button
                        variant="outline"
                        onClick={() => saveAnswersToLocal()}
                        className="gap-2"
                      >
                        <Save className="h-4 w-4" />
                        Save Draft
                      </Button>
                    )}

                    {!isReview && currentQuestionIndex === quiz.questions.length - 1 && (
                      <Button
                        onClick={() => setShowSubmitDialog(true)}
                        disabled={!canSubmit}
                        className="gap-2"
                      >
                        <CheckCircle className="h-4 w-4" />
                        Submit Quiz
                      </Button>
                    )}
                  </div>

                  <Button
                    variant="outline"
                    onClick={nextQuestion}
                    disabled={currentQuestionIndex === quiz.questions.length - 1}
                    className="gap-2"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Question Navigator */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {quiz.questions.map((question, index) => {
                    const status = getQuestionStatus(question.id);
                    const isCurrent = index === currentQuestionIndex;

                    return (
                      <button
                        key={question.id}
                        onClick={() => goToQuestion(index)}
                        className={cn(
                          "w-8 h-8 rounded text-xs font-medium transition-colors",
                          isCurrent && "ring-2 ring-primary",
                          status === 'answered'
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        )}
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded"></div>
                    <span>Not answered</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {isReview && currentAttempt && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold">
                      {currentAttempt.percentage}%
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {currentAttempt.score} / {currentAttempt.totalPoints} points
                    </div>
                    <Badge variant={currentAttempt.passed ? "default" : "destructive"}>
                      {currentAttempt.passed ? "PASSED" : "FAILED"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Submit Confirmation Dialog */}
        <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Submit Quiz</DialogTitle>
              <DialogDescription>
                Are you sure you want to submit your quiz? You have answered {answeredCount} out of {quiz.questions.length} questions.
                {!canSubmit && " Some questions are still unanswered."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitQuiz}>
                Submit
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Results State
  if (state === 'results' && currentAttempt) {
    return (
      <div className={cn("max-w-4xl mx-auto", className)}>
        <QuizResults
          attempt={currentAttempt}
          questions={quiz.questions}
          passingScore={quiz.passingScore}
          onRetake={quiz.maxAttempts ? (previousAttempts.length < quiz.maxAttempts ? retakeQuiz : undefined) : retakeQuiz}
          onBackToQuiz={quiz.allowReview ? reviewQuiz : undefined}
        />
      </div>
    );
  }

  // Submitted State (when results are not shown immediately)
  if (state === 'submitted') {
    return (
      <div className={cn("max-w-2xl mx-auto text-center space-y-6", className)}>
        <Card>
          <CardContent className="p-8 space-y-6">
            <CheckCircle className="h-16 w-16 mx-auto text-green-600" />
            <div>
              <h1 className="text-2xl font-bold">Quiz Submitted!</h1>
              <p className="text-muted-foreground mt-2">
                Your answers have been submitted successfully. Results will be available after review.
              </p>
            </div>
            <Button onClick={retakeQuiz} variant="outline" className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Take Another Attempt
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};
