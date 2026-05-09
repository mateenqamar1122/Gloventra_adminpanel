import React from 'react';
import {
  CheckCircle,
  XCircle,
  Circle,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'single-choice' | 'true-false';
  question: string;
  explanation?: string;
  options: QuizOption[];
  points: number;
  timeLimit?: number; // in seconds
}

export interface QuestionAnswer {
  questionId: string;
  selectedOptions: string[];
  isCorrect?: boolean;
  points?: number;
  timeSpent?: number;
}

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  answer?: QuestionAnswer;
  onAnswerChange: (answer: QuestionAnswer) => void;
  showResults?: boolean;
  isSubmitted?: boolean;
  timeRemaining?: number;
  className?: string;
}

export const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  questionNumber,
  totalQuestions,
  answer,
  onAnswerChange,
  showResults = false,
  isSubmitted = false,
  timeRemaining,
  className
}) => {
  const selectedOptions = answer?.selectedOptions || [];
  const isMultipleChoice = question.type === 'multiple-choice';

  const handleOptionSelect = (optionId: string) => {
    if (isSubmitted) return;

    let newSelectedOptions: string[];

    if (isMultipleChoice) {
      // Multiple choice - can select multiple options
      if (selectedOptions.includes(optionId)) {
        newSelectedOptions = selectedOptions.filter(id => id !== optionId);
      } else {
        newSelectedOptions = [...selectedOptions, optionId];
      }
    } else {
      // Single choice or true/false - only one option
      newSelectedOptions = [optionId];
    }

    // Calculate if answer is correct
    const correctOptionIds = question.options
      .filter(opt => opt.isCorrect)
      .map(opt => opt.id);

    const isCorrect =
      newSelectedOptions.length === correctOptionIds.length &&
      newSelectedOptions.every(id => correctOptionIds.includes(id));

    const newAnswer: QuestionAnswer = {
      questionId: question.id,
      selectedOptions: newSelectedOptions,
      isCorrect,
      points: isCorrect ? question.points : 0
    };

    onAnswerChange(newAnswer);
  };

  const getOptionIcon = (option: QuizOption) => {
    if (!showResults) {
      // Before submission - show selection state
      const isSelected = selectedOptions.includes(option.id);
      return isSelected ? (
        <CheckCircle className="h-5 w-5 text-primary" />
      ) : (
        <Circle className="h-5 w-5 text-muted-foreground" />
      );
    }

    // After submission - show correct/incorrect
    const isSelected = selectedOptions.includes(option.id);
    if (option.isCorrect) {
      return <CheckCircle className="h-5 w-5 text-green-600" />;
    } else if (isSelected && !option.isCorrect) {
      return <XCircle className="h-5 w-5 text-red-600" />;
    } else {
      return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getOptionClassName = (option: QuizOption) => {
    const baseClasses = "flex items-start gap-3 p-4 rounded-lg border transition-all cursor-pointer hover:bg-accent";

    if (!showResults) {
      // Before submission
      const isSelected = selectedOptions.includes(option.id);
      return cn(
        baseClasses,
        isSelected ? "border-primary bg-primary/5" : "border-border",
        isSubmitted && "cursor-not-allowed opacity-60"
      );
    }

    // After submission - show results
    const isSelected = selectedOptions.includes(option.id);
    if (option.isCorrect) {
      return cn(baseClasses, "border-green-500 bg-green-50 text-green-900");
    } else if (isSelected && !option.isCorrect) {
      return cn(baseClasses, "border-red-500 bg-red-50 text-red-900");
    } else {
      return cn(baseClasses, "border-border");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">
                Question {questionNumber} of {totalQuestions}
              </Badge>
              <Badge variant="secondary">
                {question.points} {question.points === 1 ? 'point' : 'points'}
              </Badge>
              {question.type === 'multiple-choice' && (
                <Badge variant="outline" className="text-xs">
                  Multiple answers possible
                </Badge>
              )}
            </div>
            <CardTitle className="text-lg leading-relaxed">
              {question.question}
            </CardTitle>
          </div>

          {/* Time indicator */}
          {timeRemaining !== undefined && timeRemaining > 0 && (
            <div className={cn(
              "flex items-center gap-1 text-sm",
              timeRemaining <= 30 ? "text-red-600" : "text-muted-foreground"
            )}>
              <AlertCircle className="h-4 w-4" />
              <span>{formatTime(timeRemaining)}</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => (
            <div
              key={option.id}
              className={getOptionClassName(option)}
              onClick={() => handleOptionSelect(option.id)}
            >
              {getOptionIcon(option)}
              <div className="flex-1">
                <p className="text-sm leading-relaxed">{option.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Answer Status */}
        {showResults && answer && (
          <div className={cn(
            "p-4 rounded-lg border-l-4",
            answer.isCorrect
              ? "bg-green-50 border-l-green-500 text-green-900"
              : "bg-red-50 border-l-red-500 text-red-900"
          )}>
            <div className="flex items-center gap-2 mb-2">
              {answer.isCorrect ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <XCircle className="h-5 w-5" />
              )}
              <span className="font-medium">
                {answer.isCorrect ? 'Correct!' : 'Incorrect'}
              </span>
              <span className="text-sm">
                ({answer.points || 0} of {question.points} points)
              </span>
            </div>

            {/* Explanation */}
            {question.explanation && (
              <div className="text-sm leading-relaxed mt-2">
                <strong>Explanation:</strong> {question.explanation}
              </div>
            )}
          </div>
        )}

        {/* Answer Required Notice */}
        {!isSubmitted && selectedOptions.length === 0 && (
          <div className="text-xs text-muted-foreground text-center py-2">
            Please select an answer to continue
          </div>
        )}
      </CardContent>
    </Card>
  );
};
