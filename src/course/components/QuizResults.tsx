import React from 'react';
import {
  Trophy,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  Download,
  Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Question, QuestionAnswer } from './QuizQuestion';
import { cn } from '@/lib/utils';

export interface QuizAttempt {
  id: string;
  quizId: string;
  attemptNumber: number;
  startedAt: Date;
  completedAt: Date;
  totalTimeSpent: number; // in seconds
  score: number;
  totalPoints: number;
  percentage: number;
  answers: QuestionAnswer[];
  passed: boolean;
}

interface QuizResultsProps {
  attempt: QuizAttempt;
  questions: Question[];
  passingScore?: number;
  onRetake?: () => void;
  onBackToQuiz?: () => void;
  className?: string;
}

export const QuizResults: React.FC<QuizResultsProps> = ({
  attempt,
  questions,
  passingScore = 70,
  onRetake,
  onBackToQuiz,
  className
}) => {
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getGrade = (percentage: number) => {
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-600';
      case 'B': return 'text-blue-600';
      case 'C': return 'text-yellow-600';
      case 'D': return 'text-orange-600';
      default: return 'text-red-600';
    }
  };

  const correctAnswers = attempt.answers.filter(answer => answer.isCorrect).length;
  const totalQuestions = questions.length;
  const grade = getGrade(attempt.percentage);

  const handleShare = () => {
    const text = `I just completed a quiz and scored ${attempt.percentage}% (${attempt.score}/${attempt.totalPoints} points)!`;
    if (navigator.share) {
      navigator.share({
        title: 'Quiz Results',
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      // You could show a toast here
    }
  };

  const handleDownload = () => {
    // Create a simple text report
    const report = `
Quiz Results Report
==================

Attempt: #${attempt.attemptNumber}
Date: ${formatDate(attempt.completedAt)}
Score: ${attempt.score}/${attempt.totalPoints} points (${attempt.percentage}%)
Grade: ${grade}
Time Spent: ${formatTime(attempt.totalTimeSpent)}
Status: ${attempt.passed ? 'PASSED' : 'FAILED'}

Question Breakdown:
${questions.map((q, index) => {
  const answer = attempt.answers.find(a => a.questionId === q.id);
  return `${index + 1}. ${answer?.isCorrect ? '✓' : '✗'} ${answer?.points || 0}/${q.points} points`;
}).join('\n')}
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `quiz-results-${attempt.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="text-center space-y-4">
            <div className={cn(
              "mx-auto w-20 h-20 rounded-full flex items-center justify-center",
              attempt.passed ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
            )}>
              {attempt.passed ? (
                <Trophy className="h-10 w-10" />
              ) : (
                <Target className="h-10 w-10" />
              )}
            </div>

            <div>
              <h1 className="text-3xl font-bold">
                {attempt.passed ? 'Congratulations!' : 'Keep Learning!'}
              </h1>
              <p className="text-muted-foreground">
                {attempt.passed
                  ? `You passed the quiz with ${attempt.percentage}%`
                  : `You scored ${attempt.percentage}%. You need ${passingScore}% to pass.`
                }
              </p>
            </div>

            <div className="flex justify-center">
              <Badge
                variant={attempt.passed ? "default" : "destructive"}
                className="text-lg px-4 py-2"
              >
                {attempt.passed ? 'PASSED' : 'FAILED'}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Score Overview */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className={cn("text-3xl font-bold", getGradeColor(grade))}>
              {grade}
            </div>
            <p className="text-sm text-muted-foreground">Grade</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {attempt.percentage}%
            </div>
            <p className="text-sm text-muted-foreground">Score</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold">
              {correctAnswers}/{totalQuestions}
            </div>
            <p className="text-sm text-muted-foreground">Correct</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold">
              {formatTime(attempt.totalTimeSpent)}
            </div>
            <p className="text-sm text-muted-foreground">Time</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Results */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{attempt.score} / {attempt.totalPoints} points</span>
            </div>
            <Progress value={attempt.percentage} className="h-3" />
          </div>

          <Separator />

          {/* Question Breakdown */}
          <div className="space-y-4">
            <h3 className="font-semibold">Question Breakdown</h3>
            <div className="grid gap-3">
              {questions.map((question, index) => {
                const answer = attempt.answers.find(a => a.questionId === question.id);
                const isCorrect = answer?.isCorrect || false;

                return (
                  <div
                    key={question.id}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border",
                      isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                      <div>
                        <p className="font-medium">Question {index + 1}</p>
                        <p className="text-sm text-muted-foreground truncate max-w-md">
                          {question.question}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {answer?.points || 0} / {question.points}
                      </p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Attempt Info */}
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Attempt Number</p>
              <p className="font-medium">#{attempt.attemptNumber}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Completed At</p>
              <p className="font-medium">{formatDate(attempt.completedAt)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Started At</p>
              <p className="font-medium">{formatDate(attempt.startedAt)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Passing Score</p>
              <p className="font-medium">{passingScore}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {!attempt.passed && onRetake && (
              <Button onClick={onRetake} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Retake Quiz
              </Button>
            )}

            {onBackToQuiz && (
              <Button variant="outline" onClick={onBackToQuiz} className="gap-2">
                Back to Quiz
              </Button>
            )}

            <Button variant="outline" onClick={handleShare} className="gap-2">
              <Share2 className="h-4 w-4" />
              Share Results
            </Button>

            <Button variant="outline" onClick={handleDownload} className="gap-2">
              <Download className="h-4 w-4" />
              Download Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      {!attempt.passed && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <p>To improve your score, consider:</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Review the questions you got wrong</li>
                <li>Study the provided explanations</li>
                <li>Go back to the course material for topics you struggled with</li>
                <li>Take your time when retaking the quiz</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
