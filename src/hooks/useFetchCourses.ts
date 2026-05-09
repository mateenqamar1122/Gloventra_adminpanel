import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  totalStudents: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  isEnrolled: boolean;
  progress?: number;
  totalLectures: number;
  completedLectures?: number;
  lastAccessedAt?: Date;
  enrolledAt?: Date;
  isCompleted?: boolean;
  certificate?: {
    id: string;
    earnedAt: Date;
    downloadUrl: string;
  };
  modules: {
    id: string;
    title: string;
    lessons: {
      id: string;
      title: string;
      type: 'video' | 'quiz' | 'assignment' | 'pdf';
      duration: string;
      isCompleted: boolean;
    }[];
  }[];
}

export interface FetchCoursesOptions {
  category?: string;
  level?: string;
  priceRange?: { min: number; max: number };
  search?: string;
  sortBy?: 'popularity' | 'rating' | 'price-low' | 'price-high' | 'newest';
  enrolledOnly?: boolean;
  page?: number;
  limit?: number;
}

export interface UseCoursesResult {
  courses: Course[];
  loading: boolean;
  error: string | null;
  totalCount: number;
  hasMore: boolean;
  refetch: () => void;
  loadMore: () => void;
}

export const useFetchCourses = (options: FetchCoursesOptions = {}): UseCoursesResult => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(options.page || 1);

  const limit = options.limit || 10;

  // Mock courses data - in real app, this would come from API
  const mockCourses: Course[] = [
    {
      id: '1',
      title: 'Complete React Developer Course 2024',
      description: 'Master React from basics to advanced concepts with real-world projects',
      instructor: 'John Smith',
      thumbnail: '/api/placeholder/400/300',
      category: 'Web Development',
      price: 99.99,
      originalPrice: 199.99,
      rating: 4.8,
      reviewCount: 15420,
      totalStudents: 125000,
      duration: '42 hours',
      level: 'Intermediate',
      isEnrolled: true,
      progress: 75,
      totalLectures: 45,
      completedLectures: 34,
      lastAccessedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      enrolledAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      isCompleted: false,
      modules: [
        {
          id: 'mod1',
          title: 'React Fundamentals',
          lessons: [
            { id: 'lesson1', title: 'Introduction to React', type: 'video', duration: '15 min', isCompleted: true },
            { id: 'lesson2', title: 'JSX Basics', type: 'video', duration: '20 min', isCompleted: true }
          ]
        }
      ]
    },
    {
      id: '2',
      title: 'JavaScript Fundamentals Masterclass',
      description: 'Learn JavaScript from scratch with hands-on projects and exercises',
      instructor: 'Sarah Johnson',
      thumbnail: '/api/placeholder/400/300',
      category: 'Programming',
      price: 79.99,
      rating: 4.9,
      reviewCount: 8930,
      totalStudents: 89000,
      duration: '28 hours',
      level: 'Beginner',
      isEnrolled: true,
      progress: 100,
      totalLectures: 28,
      completedLectures: 28,
      lastAccessedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      enrolledAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      isCompleted: true,
      certificate: {
        id: 'cert-1',
        earnedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        downloadUrl: '/certificates/javascript-fundamentals.pdf'
      },
      modules: []
    },
    {
      id: '3',
      title: 'UI/UX Design Principles',
      description: 'Create beautiful and user-friendly interfaces with modern design principles',
      instructor: 'Michael Chen',
      thumbnail: '/api/placeholder/400/300',
      category: 'Design',
      price: 89.99,
      originalPrice: 149.99,
      rating: 4.7,
      reviewCount: 5670,
      totalStudents: 65000,
      duration: '32 hours',
      level: 'Intermediate',
      isEnrolled: true,
      progress: 45,
      totalLectures: 32,
      completedLectures: 14,
      lastAccessedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      enrolledAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      isCompleted: false,
      modules: []
    },
    {
      id: '4',
      title: 'Python for Data Science',
      description: 'Analyze data and build machine learning models with Python',
      instructor: 'Dr. Emily Rodriguez',
      thumbnail: '/api/placeholder/400/300',
      category: 'Data Science',
      price: 119.99,
      rating: 4.6,
      reviewCount: 3420,
      totalStudents: 45000,
      duration: '48 hours',
      level: 'Advanced',
      isEnrolled: false,
      totalLectures: 56,
      modules: []
    },
    {
      id: '5',
      title: 'Node.js Backend Development',
      description: 'Build scalable backend applications with Node.js and Express',
      instructor: 'Alex Thompson',
      thumbnail: '/api/placeholder/400/300',
      category: 'Web Development',
      price: 94.99,
      originalPrice: 169.99,
      rating: 4.5,
      reviewCount: 2890,
      totalStudents: 32000,
      duration: '36 hours',
      level: 'Intermediate',
      isEnrolled: false,
      totalLectures: 42,
      modules: []
    }
  ];

  const fetchCourses = async (page: number = 1, append: boolean = false) => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));

      // Filter courses based on options
      let filteredCourses = [...mockCourses];

      if (options.category) {
        filteredCourses = filteredCourses.filter(course =>
          course.category.toLowerCase() === options.category?.toLowerCase()
        );
      }

      if (options.level) {
        filteredCourses = filteredCourses.filter(course =>
          course.level.toLowerCase() === options.level?.toLowerCase()
        );
      }

      if (options.search) {
        const searchTerm = options.search.toLowerCase();
        filteredCourses = filteredCourses.filter(course =>
          course.title.toLowerCase().includes(searchTerm) ||
          course.description.toLowerCase().includes(searchTerm) ||
          course.instructor.toLowerCase().includes(searchTerm)
        );
      }

      if (options.enrolledOnly) {
        filteredCourses = filteredCourses.filter(course => course.isEnrolled);
      }

      if (options.priceRange) {
        filteredCourses = filteredCourses.filter(course =>
          course.price >= options.priceRange!.min && course.price <= options.priceRange!.max
        );
      }

      // Sort courses
      if (options.sortBy) {
        switch (options.sortBy) {
          case 'popularity':
            filteredCourses.sort((a, b) => b.totalStudents - a.totalStudents);
            break;
          case 'rating':
            filteredCourses.sort((a, b) => b.rating - a.rating);
            break;
          case 'price-low':
            filteredCourses.sort((a, b) => a.price - b.price);
            break;
          case 'price-high':
            filteredCourses.sort((a, b) => b.price - a.price);
            break;
          case 'newest':
            filteredCourses.sort((a, b) => (b.enrolledAt?.getTime() || 0) - (a.enrolledAt?.getTime() || 0));
            break;
        }
      }

      const total = filteredCourses.length;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedCourses = filteredCourses.slice(startIndex, endIndex);

      setTotalCount(total);

      if (append) {
        setCourses(prev => [...prev, ...paginatedCourses]);
      } else {
        setCourses(paginatedCourses);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch courses';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    setCurrentPage(1);
    fetchCourses(1, false);
  };

  const loadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchCourses(nextPage, true);
  };

  // Fetch courses on mount and when options change
  useEffect(() => {
    fetchCourses(1, false);
  }, [
    options.category,
    options.level,
    options.search,
    options.sortBy,
    options.enrolledOnly,
    options.priceRange?.min,
    options.priceRange?.max
  ]);

  const hasMore = courses.length < totalCount;

  return {
    courses,
    loading,
    error,
    totalCount,
    hasMore,
    refetch,
    loadMore
  };
};
