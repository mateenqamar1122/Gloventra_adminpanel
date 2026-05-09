import React, { useState } from 'react';
import {
  CourseLayout,
  PDFViewer,
  QuizEngine,
  AssignmentUploader
} from '@/course';
import { LecturePlayer } from '@/course/components/LecturePlayer';
import { cn } from '@/lib/utils';

// Example usage of all course components
const ExampleCoursePage: React.FC = () => {
  const [activeComponent, setActiveComponent] = useState<'video' | 'pdf' | 'quiz' | 'assignment'>('video');

  // Example data - replace with actual data from your API
  const exampleVideo = {
    id: 'video-1',
    title: 'Introduction to React Hooks',
    url: 'https://example.com/video.mp4',
    duration: 1200,
    thumbnail: 'https://example.com/thumbnail.jpg',
    downloadUrl: 'https://example.com/download.mp4'
  };

  const examplePDF = {
    id: 'pdf-1',
    title: 'React Hooks Reference Guide',
    url: 'https://example.com/document.pdf',
    totalPages: 25,
    downloadUrl: 'https://example.com/download.pdf'
  };

  const exampleQuiz = {
    id: 'quiz-1',
    title: 'React Hooks Quiz',
    description: 'Test your understanding of React Hooks',
    timeLimit: 30,
    passingScore: 70,
    showResultsAfterSubmit: true,
    allowReview: true,
    questions: [
      {
        id: 'q1',
        type: 'single-choice' as const,
        question: 'What is the primary purpose of useState hook?',
        points: 10,
        options: [
          { id: 'a', text: 'To manage component state', isCorrect: true },
          { id: 'b', text: 'To handle side effects', isCorrect: false },
          { id: 'c', text: 'To optimize performance', isCorrect: false },
          { id: 'd', text: 'To handle routing', isCorrect: false },
        ],
      },
      {
        id: 'q2',
        type: 'multiple-choice' as const,
        question: 'Which hooks can handle side effects? (Select all that apply)',
        points: 15,
        options: [
          { id: 'a', text: 'useEffect', isCorrect: true },
          { id: 'b', text: 'useLayoutEffect', isCorrect: true },
          { id: 'c', text: 'useState', isCorrect: false },
          { id: 'd', text: 'useCallback', isCorrect: false },
        ],
      },
    ],
  };

  const exampleAssignment = {
    id: 'assignment-1',
    title: 'Build a Todo App with React Hooks',
    description: 'Create a functional todo application using React hooks',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    maxPoints: 100,
    allowedFileTypes: ['.zip', '.rar', '.js', '.jsx', '.ts', '.tsx'],
    maxFileSize: 50, // MB
    maxFiles: 5,
    instructions: `
      <h3>Assignment Requirements:</h3>
      <ul>
        <li>Use functional components with hooks</li>
        <li>Implement useState for state management</li>
        <li>Use useEffect for any side effects</li>
        <li>Include add, delete, and toggle functionality</li>
        <li>Style the application with CSS or a framework</li>
      </ul>
    `
  };

  const renderActiveComponent = () => {
    switch (activeComponent) {
      case 'video':
        return (
          <LecturePlayer
            video={exampleVideo}
            notes={[
              { id: '1', timestamp: 120, content: 'Introduction to hooks concept' },
              { id: '2', timestamp: 300, content: 'useState hook explanation' },
              { id: '3', timestamp: 600, content: 'useEffect hook demonstration' }
            ]}
            onProgress={(currentTime, duration) => {
              console.log('Video progress:', currentTime, duration);
            }}
            onComplete={() => {
              console.log('Video completed');
            }}
          />
        );

      case 'pdf':
        return (
          <PDFViewer
            document={examplePDF}
            onPageChange={(page) => {
              console.log('PDF page changed:', page);
            }}
          />
        );

      case 'quiz':
        return (
          <QuizEngine
            quiz={exampleQuiz}
            onComplete={(result) => {
              console.log('Quiz completed:', result);
              alert(`Quiz completed! Score: ${result.percentage}%`);
            }}
          />
        );

      case 'assignment':
        return (
          <AssignmentUploader
            assignment={exampleAssignment}
            onSubmit={(submission) => {
              console.log('Assignment submitted:', submission);
              alert('Assignment submitted successfully!');
            }}
            onSaveDraft={(submission) => {
              console.log('Assignment saved as draft:', submission);
            }}
          />
        );

      default:
        return <div>Select a component to view</div>;
    }
  };

  return (
    <CourseLayout showSidebar={true}>
      <div className="space-y-6">
        {/* Component Selector - for demo purposes */}
        <div className="flex gap-2 p-4 bg-muted rounded-lg">
          <h2 className="text-lg font-semibold mr-4">Demo Components:</h2>
          <button
            onClick={() => setActiveComponent('video')}
            className={cn(
              'px-3 py-1 rounded border border-border',
              activeComponent === 'video'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background text-foreground'
            )}
          >
            Video Player
          </button>
          <button
            onClick={() => setActiveComponent('pdf')}
            className={cn(
              'px-3 py-1 rounded border border-border',
              activeComponent === 'pdf'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background text-foreground'
            )}
          >
            PDF Viewer
          </button>
          <button
            onClick={() => setActiveComponent('quiz')}
            className={cn(
              'px-3 py-1 rounded border border-border',
              activeComponent === 'quiz'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background text-foreground'
            )}
          >
            Quiz Engine
          </button>
          <button
            onClick={() => setActiveComponent('assignment')}
            className={cn(
              'px-3 py-1 rounded border border-border',
              activeComponent === 'assignment'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background text-foreground'
            )}
          >
            Assignment Uploader
          </button>
        </div>

        {/* Active Component */}
        <div className="min-h-[400px]">
          {renderActiveComponent()}
        </div>
      </div>
    </CourseLayout>
  );
};

export default ExampleCoursePage;
