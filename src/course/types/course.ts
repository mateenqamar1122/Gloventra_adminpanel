export interface Instructor {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  rating?: number;
}

export interface CourseLesson {
  id: string;
  title: string;
  type: 'video' | 'quiz' | 'assignment' | 'pdf' | 'reading';
  duration?: string;
  isCompleted?: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  description?: string;
  lessons: CourseLesson[];
}

export interface CourseRating {
  average: number;
  count: number;
  breakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  instructor: Instructor;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  originalPrice?: number;
  duration: string; // e.g., "8 hours", "12 weeks"
  totalLectures: number;
  totalStudents: number;
  rating: CourseRating;
  tags: string[];
  isPopular?: boolean;
  isBestseller?: boolean;
  lastUpdated: Date;
  language: string;
  requirements: string[];
  whatYouWillLearn: string[];
  modules?: CourseModule[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserCourseStatus {
  courseId: string;
  status: 'not_enrolled' | 'enrolled' | 'in_progress' | 'completed';
  progress: number; // 0-100
  enrolledAt?: Date;
  lastAccessedAt?: Date;
  lastAccessedLesson?: string;
  completedAt?: Date;
}

export interface CourseFilters {
  category: string;
  level: string;
  priceRange: {
    min: number;
    max: number;
  };
  rating: number;
  duration: string;
  language: string;
}

export interface CoursesState {
  courses: Course[];
  filteredCourses: Course[];
  loading: boolean;
  error: string | null;
  userCourseStatuses: UserCourseStatus[];
  totalCourses: number;
  currentPage: number;
  totalPages: number;
  filters: Partial<CourseFilters>;
  searchQuery: string;
}
