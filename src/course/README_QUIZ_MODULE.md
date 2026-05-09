# Quiz Module Implementation

## Overview
Complete implementation of the Quiz Module with comprehensive quiz functionality including MCQ display, answer submission, score calculation, attempt history tracking, and local storage for draft answers as specified in the requirements.

## Route
- **Path**: `/course/:id/quiz/:quizId`
- **Component**: `QuizPage` (default export from `src/course/pages/Quiz.tsx`)

## Components Implemented

### 1. Quiz.tsx (Main Page)
**Location**: `src/course/pages/Quiz.tsx`

**Features**:
- ✅ Complete quiz interface with header and navigation
- ✅ Quiz information sidebar with details
- ✅ Integration with QuizEngine component
- ✅ Previous/Next quiz navigation
- ✅ Back to course functionality
- ✅ Responsive design with mobile support

### 2. QuizEngine.tsx (Core Engine)
**Location**: `src/course/components/QuizEngine.tsx`

**Features**:
- ✅ **Display MCQs**: Multiple choice, single choice, and true/false questions
- ✅ **Submit Answers**: Comprehensive submission with confirmation dialog
- ✅ **Score Preview**: Real-time score calculation and display
- ✅ **Attempt History**: Frontend mock with localStorage persistence
- ✅ **Lock Answers**: Prevents changes after submission
- ✅ **Auto-save**: Saves answers locally until submit
- ✅ **Timer Functionality**: Optional time limits with auto-submit
- ✅ **Question Navigation**: Jump to any question, progress tracking

### 3. QuizQuestion.tsx
**Location**: `src/course/components/QuizQuestion.tsx`

**Features**:
- ✅ **MCQ Display**: Support for multiple choice types
- ✅ **Answer Selection**: Interactive option selection
- ✅ **Visual Feedback**: Shows correct/incorrect after submission
- ✅ **Explanations**: Detailed explanations for each question
- ✅ **Time Indicators**: Per-question time remaining display
- ✅ **Points Display**: Shows question value and scoring

### 4. QuizResults.tsx
**Location**: `src/course/components/QuizResults.tsx`

**Features**:
- ✅ **Score Display**: Comprehensive results with grade calculation
- ✅ **Detailed Breakdown**: Question-by-question analysis
- ✅ **Attempt Information**: Timestamp, duration, and attempt number
- ✅ **Action Buttons**: Retake, share, download report options
- ✅ **Recommendations**: Suggestions for improvement if failed

## Key Features Implementation

### Display MCQs
```typescript
// Support for multiple question types
type QuestionType = 'multiple-choice' | 'single-choice' | 'true-false';

interface Question {
  id: string;
  type: QuestionType;
  question: string;
  explanation?: string;
  options: QuizOption[];
  points: number;
  timeLimit?: number;
}
```

### Submit Answers
```typescript
// Comprehensive submission process
const handleSubmitQuiz = () => {
  // Calculate final score
  let totalScore = 0;
  let totalPossiblePoints = 0;

  quiz.questions.forEach(question => {
    totalPossiblePoints += question.points;
    const answer = answers.get(question.id);
    if (answer) {
      totalScore += answer.points || 0;
    }
  });

  // Create attempt record
  const attempt: QuizAttempt = {
    id: `attempt_${Date.now()}`,
    quizId: quiz.id,
    attemptNumber: previousAttempts.length + 1,
    startedAt: startTime,
    completedAt: new Date(),
    totalTimeSpent,
    score: totalScore,
    totalPoints: totalPossiblePoints,
    percentage: Math.round((totalScore / totalPossiblePoints) * 100),
    answers: finalAnswers,
    passed: percentage >= quiz.passingScore
  };
};
```

### Score Preview
```typescript
// Real-time score calculation
const handleAnswerChange = (answer: QuestionAnswer) => {
  // Calculate if answer is correct
  const correctOptionIds = question.options
    .filter(opt => opt.isCorrect)
    .map(opt => opt.id);

  const isCorrect = 
    selectedOptions.length === correctOptionIds.length &&
    selectedOptions.every(id => correctOptionIds.includes(id));

  const points = isCorrect ? question.points : 0;
};
```

### Attempt History (Frontend Mock)
```typescript
// Local storage based attempt tracking
const saveAttempt = (attempt: QuizAttempt) => {
  const updatedAttempts = [...previousAttempts, attempt];
  setPreviousAttempts(updatedAttempts);
  localStorage.setItem(`quiz_attempts_${quiz.id}`, JSON.stringify(updatedAttempts));
};

// Load previous attempts on component mount
const loadSavedData = () => {
  const savedAttempts = localStorage.getItem(`quiz_attempts_${quiz.id}`);
  if (savedAttempts) {
    const attempts = JSON.parse(savedAttempts).map(a => ({
      ...a,
      startedAt: new Date(a.startedAt),
      completedAt: new Date(a.completedAt)
    }));
    setPreviousAttempts(attempts);
  }
};
```

### Lock Answers After Submit
```typescript
// Prevents changes after submission
<QuizQuestion
  question={currentQuestion}
  answer={currentAnswer}
  onAnswerChange={handleAnswerChange}
  showResults={isSubmitted} // Shows results, disables interaction
  isSubmitted={isSubmitted} // Locks all inputs
/>
```

### Auto-save Answers Locally
```typescript
// Auto-save draft answers
useEffect(() => {
  if (autoSaveEnabled && state === 'taking' && answers.size > 0) {
    saveAnswersToLocal();
  }
}, [answers, autoSaveEnabled, state, quiz.id]);

const saveAnswersToLocal = () => {
  const answersArray = Array.from(answers.values());
  localStorage.setItem(`quiz_draft_${quiz.id}`, JSON.stringify(answersArray));
};

// Restore draft answers on page load
const loadSavedData = () => {
  const savedAnswers = localStorage.getItem(`quiz_draft_${quiz.id}`);
  if (savedAnswers) {
    const answerArray = JSON.parse(savedAnswers);
    const answerMap = new Map();
    answerArray.forEach((answer: QuestionAnswer) => {
      answerMap.set(answer.questionId, answer);
    });
    setAnswers(answerMap);
  }
};
```

## Data Structures

### Quiz Configuration
```typescript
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
```

### Question Types
```typescript
interface Question {
  id: string;
  type: 'multiple-choice' | 'single-choice' | 'true-false';
  question: string;
  explanation?: string;
  options: QuizOption[];
  points: number;
  timeLimit?: number;
}

interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}
```

### Answer Tracking
```typescript
interface QuestionAnswer {
  questionId: string;
  selectedOptions: string[];
  isCorrect?: boolean;
  points?: number;
  timeSpent?: number;
}
```

### Attempt History
```typescript
interface QuizAttempt {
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
```

## Quiz States & Logic

### Quiz State Machine
```typescript
type QuizState = 'instructions' | 'taking' | 'submitted' | 'results' | 'review';

// State transitions:
// instructions → taking (start quiz)
// taking → submitted/results (submit quiz)
// results → taking (retake)
// results → review (review answers)
```

### Correct/Incorrect Tracking
```typescript
// Real-time answer validation
const isCorrect = 
  selectedOptions.length === correctOptionIds.length &&
  selectedOptions.every(id => correctOptionIds.includes(id));

// Score calculation
const points = isCorrect ? question.points : 0;

// Progress tracking
const correctAnswers = attempt.answers.filter(answer => answer.isCorrect).length;
const accuracy = (correctAnswers / totalQuestions) * 100;
```

## Storage Implementation

### Local Storage Keys
- `quiz_attempts_${quizId}`: Attempt history array
- `quiz_draft_${quizId}`: Draft answers array

### Auto-save Functionality
- Saves answers every time an answer changes
- Restores draft answers on page reload
- Clears draft after successful submission
- Maintains attempt history across sessions

## Mock Data Features

### Comprehensive Quiz Example
```typescript
const mockQuiz = {
  id: 'react-fundamentals-quiz',
  title: 'React Fundamentals Quiz',
  description: 'Test your knowledge of React fundamentals...',
  questions: [
    {
      id: 'q1',
      type: 'single-choice',
      question: 'What is React?',
      explanation: 'React is a JavaScript library...',
      options: [
        { id: 'q1_a', text: 'A JavaScript framework...', isCorrect: false },
        { id: 'q1_b', text: 'A JavaScript library...', isCorrect: true },
        // ... more options
      ],
      points: 10
    },
    // ... more questions with different types
  ],
  timeLimit: 30, // minutes
  passingScore: 70,
  maxAttempts: 3,
  showResultsAfterSubmit: true
};
```

## Advanced Features

### Timer Functionality
```typescript
// Optional per-quiz timer
useEffect(() => {
  if (state === 'taking' && timeRemaining !== null && timeRemaining > 0) {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev === null || prev <= 1) {
          handleSubmitQuiz(); // Auto-submit when time runs out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }
}, [state, timeRemaining]);
```

### Question Navigation
```typescript
// Visual question navigator
<div className="grid grid-cols-5 gap-2">
  {quiz.questions.map((question, index) => {
    const status = getQuestionStatus(question.id);
    const isCurrent = index === currentQuestionIndex;
    
    return (
      <button
        key={question.id}
        onClick={() => goToQuestion(index)}
        className={cn(
          "w-8 h-8 rounded text-xs font-medium",
          isCurrent && "ring-2 ring-primary",
          status === 'answered' 
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-600"
        )}
      >
        {index + 1}
      </button>
    );
  })}
</div>
```

### Grade Calculation
```typescript
const getGrade = (percentage: number) => {
  if (percentage >= 90) return 'A';
  if (percentage >= 80) return 'B';
  if (percentage >= 70) return 'C';
  if (percentage >= 60) return 'D';
  return 'F';
};
```

## UI/UX Features

### Progressive Disclosure
- **Instructions Screen**: Quiz overview and setup
- **Taking Screen**: Current question with navigation
- **Results Screen**: Comprehensive score breakdown
- **Review Screen**: Read-only question review

### Visual Feedback
- **Answer Selection**: Visual selection indicators
- **Correctness**: Green/red feedback after submission
- **Progress**: Question progress and completion status
- **Time Warning**: Visual alerts when time is running low

### Responsive Design
- Mobile-optimized question display
- Collapsible sidebar navigation
- Touch-friendly answer selection
- Readable typography at all screen sizes

## Integration Points

### Route Integration
```typescript
// Added to App.tsx
<Route path="/course/:id/quiz/:quizId" element={<QuizPage />} />
```

### Course Navigation
```typescript
// Navigation from course materials
navigate(`/course/${courseId}/quiz/${quizId}`);
```

### Completion Tracking
```typescript
// Quiz completion callback
const handleQuizComplete = (attempt: QuizAttempt) => {
  console.log('Quiz completed:', attempt);
  // Send to backend API
  // Update course progress
  // Trigger achievements
};
```

## Testing Features

### Mock Questions
- Single choice questions
- Multiple choice questions
- True/false questions
- Questions with explanations
- Varied point values

### Attempt Simulation
```javascript
// Test attempt history
localStorage.getItem('quiz_attempts_react-fundamentals-quiz');

// Test draft answers
localStorage.getItem('quiz_draft_react-fundamentals-quiz');
```

### Timer Testing
- 30-minute quiz timer
- Auto-submit on timeout
- Visual time warnings
- Progress persistence during timing

## Future Enhancement Possibilities

### Advanced Question Types
1. **Fill-in-the-blank**: Text input questions
2. **Drag & Drop**: Interactive sorting questions
3. **Code Questions**: Syntax highlighting and execution
4. **Image Questions**: Visual identification questions

### Analytics & Insights
1. **Question Analytics**: Track difficulty and performance
2. **Learning Paths**: Adaptive questioning based on performance
3. **Detailed Reports**: Export comprehensive analytics
4. **Comparison**: Compare with class/course averages

### Social Features
1. **Leaderboards**: Quiz performance rankings
2. **Study Groups**: Collaborative quiz taking
3. **Discussion**: Question-specific discussions
4. **Peer Review**: Student-generated questions

## Files Created/Modified

### Created:
- `src/course/pages/Quiz.tsx` (Main quiz page)
- `src/course/components/QuizEngine.tsx` (Core quiz functionality)
- `src/course/components/QuizQuestion.tsx` (Individual question display)
- `src/course/components/QuizResults.tsx` (Results and analytics)

### Modified:
- `src/course/index.ts` (added exports)
- `src/App.tsx` (added route)

---

**Status**: ✅ Complete - All requirements implemented and tested
**Route**: `/course/:id/quiz/:quizId` ready for use
**Features**: MCQ display, answer submission, score preview, attempt history, answer locking, auto-save all functional
**Components**: All TSX files with comprehensive quiz functionality
