import type { Course } from './course';

export interface CourseModule {
  id: string;
  title: string;
  description?: string;
  duration: string;
  order: number;
  lessons: CourseLesson[];
  isCompleted?: boolean;
  isLocked?: boolean;
}

export interface CourseLesson {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz' | 'assignment';
  duration: string;
  order: number;
  isCompleted?: boolean;
  isLocked?: boolean;
  url?: string;
  description?: string;
}

export interface CourseReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: Date;
  helpfulCount: number;
  isHelpful?: boolean;
  courseProgress?: number;
}

export interface CourseDetails extends Omit<Course, 'modules'> {
  modules: CourseModule[];
  reviews: CourseReview[];
  totalDuration: string;
  totalModules: number;
  totalLessons: number;
  completionRate: number;
  certificateAvailable: boolean;
  prerequisites: string[];
  targetAudience: string[];
  courseOutline: string;
  learningObjectives: string[];
  faqs: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
}

export interface CourseProgress {
  courseId: string;
  completedLessons: string[];
  completedModules: string[];
  currentLesson?: string;
  progressPercentage: number;
  timeSpent: number;
  lastAccessedAt: Date;
  certificateEarned?: boolean;
}

