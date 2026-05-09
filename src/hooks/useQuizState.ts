import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

export interface QuizQuestion {
  id: string;
  type: 'single-choice' | 'multiple-choice' | 'true-false';
  question: string;
  options: Array<{
    id: string;
    text: string;
    isCorrect: boolean;
  }>;
  explanation?: string;
  points: number;
  timeLimit?: number; // in seconds
}

export interface QuizAnswer {
  questionId: string;
  selectedOptions: string[];
  isCorrect?: boolean;
  points?: number;
  timeSpent?: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  attemptNumber: number;
  startedAt: Date;
  completedAt?: Date;
  totalTimeSpent: number;
  score: number;
  totalPoints: number;
  percentage: number;
  answers: QuizAnswer[];
  passed: boolean;
  status: 'in-progress' | 'completed' | 'abandoned';
}

export interface QuizState {
  quizId: string;
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  answers: Map<string, QuizAnswer>;
  timeRemaining?: number;
  startTime?: Date;
  currentAttempt?: QuizAttempt;
  previousAttempts: QuizAttempt[];
  isSubmitted: boolean;
  passingScore: number;
  maxAttempts?: number;
}

export interface UseQuizStateOptions {
  quizId: string;
  passingScore?: number;
  timeLimit?: number; // in minutes
  maxAttempts?: number;
  autoSave?: boolean;
}

export interface UseQuizStateResult {
  quizState: QuizState;
  loading: boolean;
  error: string | null;

  // Navigation
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;

  // Answer management
  answerQuestion: (questionId: string, selectedOptions: string[]) => void;
  clearAnswer: (questionId: string) => void;

  // Quiz control
  startQuiz: () => void;
  submitQuiz: () => Promise<QuizAttempt>;
  saveProgress: () => void;
  resetQuiz: () => void;

  // State queries
  getQuestionProgress: () => { answered: number; total: number };
  getTimeRemaining: () => number;
  canSubmit: () => boolean;
  isLastQuestion: () => boolean;
  isFirstQuestion: () => boolean;
  getQuestionAnswer: (questionId: string) => QuizAnswer | undefined;

  // Utilities
  calculateScore: (answers: Map<string, QuizAnswer>) => { score: number; totalPoints: number; percentage: number };
  formatTime: (seconds: number) => string;
}

export const useQuizState = (options: UseQuizStateOptions): UseQuizStateResult => {
  const [quizState, setQuizState] = useState<QuizState>({
    quizId: options.quizId,
    questions: [],
    currentQuestionIndex: 0,
    answers: new Map(),
    previousAttempts: [],
    isSubmitted: false,
    passingScore: options.passingScore || 70
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock quiz questions - in real app, this would come from API
  const mockQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      type: 'single-choice',
      question: 'What is React?',
      options: [
        { id: 'q1_a', text: 'A JavaScript framework for building mobile apps', isCorrect: false },
        { id: 'q1_b', text: 'A JavaScript library for building user interfaces', isCorrect: true },
        { id: 'q1_c', text: 'A CSS framework for styling', isCorrect: false },
        { id: 'q1_d', text: 'A database management system', isCorrect: false }
      ],
      explanation: 'React is a JavaScript library for building user interfaces, particularly web applications.',
      points: 10
    },
    {
      id: 'q2',
      type: 'multiple-choice',
      question: 'Which of the following are React Hooks? (Select all that apply)',
      options: [
        { id: 'q2_a', text: 'useState', isCorrect: true },
        { id: 'q2_b', text: 'useEffect', isCorrect: true },
        { id: 'q2_c', text: 'onClick', isCorrect: false },
        { id: 'q2_d', text: 'render()', isCorrect: false }
      ],
      explanation: 'useState and useEffect are built-in React Hooks for managing state and side effects.',
      points: 15
    },
    {
      id: 'q3',
      type: 'true-false',
      question: 'Props in React are mutable (can be changed).',
      options: [
        { id: 'q3_a', text: 'True', isCorrect: false },
        { id: 'q3_b', text: 'False', isCorrect: true }
      ],
      explanation: 'Props in React are immutable. They are read-only and should not be modified.',
      points: 10
    }
  ];

  // Load quiz data and previous attempts
  const loadQuizData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));

      // Load previous attempts from localStorage
      const attemptsKey = `quiz_attempts_${options.quizId}`;
      const savedAttempts = localStorage.getItem(attemptsKey);
      const previousAttempts = savedAttempts ? JSON.parse(savedAttempts).map((attempt: any) => ({
        ...attempt,
        startedAt: new Date(attempt.startedAt),
        completedAt: attempt.completedAt ? new Date(attempt.completedAt) : undefined
      })) : [];

      // Load current progress if exists
      const progressKey = `quiz_progress_${options.quizId}`;
      const savedProgress = localStorage.getItem(progressKey);
      let currentAnswers = new Map();
      let currentAttempt: QuizAttempt | undefined;

      if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        currentAnswers = new Map(progress.answers || []);

        if (progress.currentAttempt) {
          currentAttempt = {
            ...progress.currentAttempt,
            startedAt: new Date(progress.currentAttempt.startedAt)
          };
        }
      }

      setQuizState(prev => ({
        ...prev,
        questions: mockQuestions,
        answers: currentAnswers,
        previousAttempts,
        currentAttempt,
        timeRemaining: options.timeLimit ? options.timeLimit * 60 : undefined,
        maxAttempts: options.maxAttempts
      }));

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load quiz data';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [options.quizId, options.timeLimit, options.maxAttempts]);

  // Save progress to localStorage
  const saveProgress = useCallback(() => {
    const progressKey = `quiz_progress_${options.quizId}`;
    const progressData = {
      answers: Array.from(quizState.answers.entries()),
      currentQuestionIndex: quizState.currentQuestionIndex,
      timeRemaining: quizState.timeRemaining,
      currentAttempt: quizState.currentAttempt
    };
    localStorage.setItem(progressKey, JSON.stringify(progressData));
  }, [options.quizId, quizState]);

  // Auto-save progress
  useEffect(() => {
    if (options.autoSave !== false && quizState.answers.size > 0) {
      const timer = setTimeout(saveProgress, 2000);
      return () => clearTimeout(timer);
    }
  }, [quizState.answers, saveProgress, options.autoSave]);

  // Timer functionality
  useEffect(() => {
    if (quizState.timeRemaining !== undefined && quizState.timeRemaining > 0 && !quizState.isSubmitted) {
      const timer = setInterval(() => {
        setQuizState(prev => {
          const newTime = (prev.timeRemaining || 0) - 1;
          if (newTime <= 0) {
            // Auto-submit when time runs out
            setTimeout(() => submitQuiz(), 0);
          }
          return { ...prev, timeRemaining: Math.max(0, newTime) };
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [quizState.timeRemaining, quizState.isSubmitted]);

  // Navigation functions
  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < quizState.questions.length) {
      setQuizState(prev => ({ ...prev, currentQuestionIndex: index }));
    }
  }, [quizState.questions.length]);

  const nextQuestion = useCallback(() => {
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: Math.min(prev.currentQuestionIndex + 1, prev.questions.length - 1)
    }));
  }, []);

  const previousQuestion = useCallback(() => {
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: Math.max(prev.currentQuestionIndex - 1, 0)
    }));
  }, []);

  // Answer management
  const answerQuestion = useCallback((questionId: string, selectedOptions: string[]) => {
    const question = quizState.questions.find(q => q.id === questionId);
    if (!question) return;

    const correctOptions = question.options.filter(opt => opt.isCorrect).map(opt => opt.id);
    const isCorrect =
      selectedOptions.length === correctOptions.length &&
      selectedOptions.every(id => correctOptions.includes(id));

    const answer: QuizAnswer = {
      questionId,
      selectedOptions,
      isCorrect,
      points: isCorrect ? question.points : 0
    };

    setQuizState(prev => {
      const newAnswers = new Map(prev.answers);
      newAnswers.set(questionId, answer);
      return { ...prev, answers: newAnswers };
    });
  }, [quizState.questions]);

  const clearAnswer = useCallback((questionId: string) => {
    setQuizState(prev => {
      const newAnswers = new Map(prev.answers);
      newAnswers.delete(questionId);
      return { ...prev, answers: newAnswers };
    });
  }, []);

  // Quiz control functions
  const startQuiz = useCallback(() => {
    const attemptNumber = quizState.previousAttempts.length + 1;
    const newAttempt: QuizAttempt = {
      id: `attempt_${Date.now()}`,
      quizId: options.quizId,
      attemptNumber,
      startedAt: new Date(),
      totalTimeSpent: 0,
      score: 0,
      totalPoints: 0,
      percentage: 0,
      answers: [],
      passed: false,
      status: 'in-progress'
    };

    setQuizState(prev => ({
      ...prev,
      startTime: new Date(),
      currentAttempt: newAttempt,
      answers: new Map(),
      currentQuestionIndex: 0,
      isSubmitted: false,
      timeRemaining: options.timeLimit ? options.timeLimit * 60 : undefined
    }));
  }, [options.quizId, options.timeLimit, quizState.previousAttempts.length]);

  const calculateScore = useCallback((answers: Map<string, QuizAnswer>) => {
    const totalPoints = quizState.questions.reduce((sum, q) => sum + q.points, 0);
    const score = Array.from(answers.values()).reduce((sum, answer) => sum + (answer.points || 0), 0);
    const percentage = totalPoints > 0 ? Math.round((score / totalPoints) * 100) : 0;

    return { score, totalPoints, percentage };
  }, [quizState.questions]);

  const submitQuiz = useCallback(async (): Promise<QuizAttempt> => {
    if (!quizState.currentAttempt || !quizState.startTime) {
      throw new Error('No active quiz attempt');
    }

    const endTime = new Date();
    const totalTimeSpent = Math.floor((endTime.getTime() - quizState.startTime.getTime()) / 1000);
    const { score, totalPoints, percentage } = calculateScore(quizState.answers);

    const completedAttempt: QuizAttempt = {
      ...quizState.currentAttempt,
      completedAt: endTime,
      totalTimeSpent,
      score,
      totalPoints,
      percentage,
      answers: Array.from(quizState.answers.values()),
      passed: percentage >= quizState.passingScore,
      status: 'completed'
    };

    // Save attempt
    const attemptsKey = `quiz_attempts_${options.quizId}`;
    const updatedAttempts = [...quizState.previousAttempts, completedAttempt];
    localStorage.setItem(attemptsKey, JSON.stringify(updatedAttempts));

    // Clear progress
    const progressKey = `quiz_progress_${options.quizId}`;
    localStorage.removeItem(progressKey);

    setQuizState(prev => ({
      ...prev,
      previousAttempts: updatedAttempts,
      isSubmitted: true,
      currentAttempt: undefined
    }));

    toast.success(`Quiz submitted! Score: ${percentage}%`);
    return completedAttempt;
  }, [quizState, options.quizId, calculateScore]);

  const resetQuiz = useCallback(() => {
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: 0,
      answers: new Map(),
      isSubmitted: false,
      currentAttempt: undefined,
      timeRemaining: options.timeLimit ? options.timeLimit * 60 : undefined
    }));

    // Clear saved progress
    const progressKey = `quiz_progress_${options.quizId}`;
    localStorage.removeItem(progressKey);
  }, [options.quizId, options.timeLimit]);

  // State query functions
  const getQuestionProgress = useCallback(() => {
    const answered = quizState.answers.size;
    const total = quizState.questions.length;
    return { answered, total };
  }, [quizState.answers.size, quizState.questions.length]);

  const getTimeRemaining = useCallback(() => {
    return quizState.timeRemaining || 0;
  }, [quizState.timeRemaining]);

  const canSubmit = useCallback(() => {
    return quizState.answers.size === quizState.questions.length && !quizState.isSubmitted;
  }, [quizState.answers.size, quizState.questions.length, quizState.isSubmitted]);

  const isLastQuestion = useCallback(() => {
    return quizState.currentQuestionIndex === quizState.questions.length - 1;
  }, [quizState.currentQuestionIndex, quizState.questions.length]);

  const isFirstQuestion = useCallback(() => {
    return quizState.currentQuestionIndex === 0;
  }, [quizState.currentQuestionIndex]);

  const getQuestionAnswer = useCallback((questionId: string) => {
    return quizState.answers.get(questionId);
  }, [quizState.answers]);

  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  // Load quiz data on mount
  useEffect(() => {
    loadQuizData();
  }, [loadQuizData]);

  return {
    quizState,
    loading,
    error,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    answerQuestion,
    clearAnswer,
    startQuiz,
    submitQuiz,
    saveProgress,
    resetQuiz,
    getQuestionProgress,
    getTimeRemaining,
    canSubmit,
    isLastQuestion,
    isFirstQuestion,
    getQuestionAnswer,
    calculateScore,
    formatTime
  };
};
