import { useState, useEffect, useCallback } from 'react';
import { Course, UserCourseStatus, CourseFilters, CoursesState } from '../types/course';
import { mockCourses, mockUserCourseStatuses } from '../data/mockCourses';

interface UseCourseListOptions {
  initialFilters?: Partial<CourseFilters>;
  initialSearchQuery?: string;
  coursesPerPage?: number;
}

interface UseCourseListReturn {
  state: CoursesState;
  actions: {
    setSearchQuery: (query: string) => void;
    setFilters: (filters: Partial<CourseFilters>) => void;
    resetFilters: () => void;
    setCurrentPage: (page: number) => void;
    enrollInCourse: (courseId: string) => Promise<void>;
    updateUserStatus: (courseId: string, status: UserCourseStatus) => void;
    refreshCourses: () => Promise<void>;
  };
  computed: {
    filteredCourses: Course[];
    totalPages: number;
    paginatedCourses: Course[];
  };
}

export const useCourseList = (options: UseCourseListOptions = {}): UseCourseListReturn => {
  const {
    initialFilters = {},
    initialSearchQuery = '',
    coursesPerPage = 12
  } = options;

  const [state, setState] = useState<CoursesState>({
    courses: [],
    filteredCourses: [],
    loading: true,
    error: null,
    userCourseStatuses: [],
    totalCourses: 0,
    currentPage: 1,
    totalPages: 0,
    filters: initialFilters,
    searchQuery: initialSearchQuery
  });

  // Simulate API call to fetch courses
  const fetchCourses = useCallback(async (): Promise<Course[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockCourses;
  }, []);

  // Simulate API call to fetch user course statuses
  const fetchUserStatuses = useCallback(async (): Promise<UserCourseStatus[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockUserCourseStatuses;
  }, []);

  // Filter and sort courses based on current state
  const getFilteredCourses = useCallback((
    courses: Course[],
    searchQuery: string,
    filters: Partial<CourseFilters>
  ): Course[] => {
    let filtered = [...courses];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query) ||
        course.instructor.name.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Apply category filter
    if (filters.category && filters.category !== 'All Categories') {
      filtered = filtered.filter(course => course.category === filters.category);
    }

    // Apply level filter
    if (filters.level && filters.level !== 'All Levels') {
      filtered = filtered.filter(course => course.level === filters.level);
    }

    // Apply price filter
    if (filters.priceRange) {
      const { min, max } = filters.priceRange;
      filtered = filtered.filter(course => {
        if (max === Infinity) return course.price >= min;
        return course.price >= min && course.price <= max;
      });
    }

    // Apply rating filter
    if (filters.rating) {
      filtered = filtered.filter(course => course.rating.average >= filters.rating!);
    }

    // Apply duration filter
    if (filters.duration) {
      filtered = filtered.filter(course => {
        const hours = parseInt(course.duration);
        switch (filters.duration) {
          case 'Under 5 hours':
            return hours < 5;
          case '5-10 hours':
            return hours >= 5 && hours <= 10;
          case '10-20 hours':
            return hours > 10 && hours <= 20;
          case '20+ hours':
            return hours > 20;
          default:
            return true;
        }
      });
    }

    return filtered;
  }, []);

  // Get paginated courses
  const getPaginatedCourses = useCallback((
    courses: Course[],
    currentPage: number,
    perPage: number
  ): Course[] => {
    const startIndex = (currentPage - 1) * perPage;
    return courses.slice(startIndex, startIndex + perPage);
  }, []);

  // Initialize data
  useEffect(() => {
    const loadData = async () => {
      setState(prev => ({ ...prev, loading: true, error: null }));

      try {
        const [courses, userStatuses] = await Promise.all([
          fetchCourses(),
          fetchUserStatuses()
        ]);

        setState(prev => ({
          ...prev,
          courses,
          userCourseStatuses: userStatuses,
          totalCourses: courses.length,
          loading: false
        }));
      } catch (error) {
        setState(prev => ({
          ...prev,
          error: error instanceof Error ? error.message : 'Failed to load courses',
          loading: false
        }));
      }
    };

    loadData();
  }, [fetchCourses, fetchUserStatuses]);

  // Computed values
  const filteredCourses = getFilteredCourses(state.courses, state.searchQuery, state.filters);
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
  const paginatedCourses = getPaginatedCourses(filteredCourses, state.currentPage, coursesPerPage);

  // Actions
  const setSearchQuery = useCallback((query: string) => {
    setState(prev => ({
      ...prev,
      searchQuery: query,
      currentPage: 1
    }));
  }, []);

  const setFilters = useCallback((filters: Partial<CourseFilters>) => {
    setState(prev => ({
      ...prev,
      filters,
      currentPage: 1
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setState(prev => ({
      ...prev,
      filters: {},
      currentPage: 1
    }));
  }, []);

  const setCurrentPage = useCallback((page: number) => {
    setState(prev => ({ ...prev, currentPage: page }));
  }, []);

  const enrollInCourse = useCallback(async (courseId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newStatus: UserCourseStatus = {
        courseId,
        status: 'enrolled',
        progress: 0,
        enrolledAt: new Date()
      };

      setState(prev => ({
        ...prev,
        userCourseStatuses: [
          ...prev.userCourseStatuses.filter(s => s.courseId !== courseId),
          newStatus
        ]
      }));
    } catch (error) {
      throw new Error('Failed to enroll in course');
    }
  }, []);

  const updateUserStatus = useCallback((courseId: string, status: UserCourseStatus) => {
    setState(prev => ({
      ...prev,
      userCourseStatuses: [
        ...prev.userCourseStatuses.filter(s => s.courseId !== courseId),
        status
      ]
    }));
  }, []);

  const refreshCourses = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true }));

    try {
      const [courses, userStatuses] = await Promise.all([
        fetchCourses(),
        fetchUserStatuses()
      ]);

      setState(prev => ({
        ...prev,
        courses,
        userCourseStatuses: userStatuses,
        totalCourses: courses.length,
        loading: false
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to refresh courses',
        loading: false
      }));
    }
  }, [fetchCourses, fetchUserStatuses]);

  return {
    state,
    actions: {
      setSearchQuery,
      setFilters,
      resetFilters,
      setCurrentPage,
      enrollInCourse,
      updateUserStatus,
      refreshCourses
    },
    computed: {
      filteredCourses,
      totalPages,
      paginatedCourses
    }
  };
};

// Hook for individual course operations
export const useCourse = (courseId: string) => {
  const [course, setCourse] = useState<Course | null>(null);
  const [userStatus, setUserStatus] = useState<UserCourseStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCourse = async () => {
      setLoading(true);
      setError(null);

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        const foundCourse = mockCourses.find(c => c.id === courseId);
        const foundStatus = mockUserCourseStatuses.find(s => s.courseId === courseId);

        if (!foundCourse) {
          throw new Error('Course not found');
        }

        setCourse(foundCourse);
        setUserStatus(foundStatus || null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load course');
      } finally {
        setLoading(false);
      }
    };

    if (courseId) {
      loadCourse();
    }
  }, [courseId]);

  const updateProgress = useCallback(async (progress: number) => {
    if (!userStatus) return;

    const updatedStatus: UserCourseStatus = {
      ...userStatus,
      progress,
      lastAccessedAt: new Date(),
      status: progress >= 100 ? 'completed' : 'in_progress',
      ...(progress >= 100 && { completedAt: new Date() })
    };

    setUserStatus(updatedStatus);

    // Simulate API call to update progress
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      // In real app, call API to update progress
    } catch (error) {
      // Revert on error
      setUserStatus(userStatus);
      throw error;
    }
  }, [userStatus]);

  return {
    course,
    userStatus,
    loading,
    error,
    updateProgress
  };
};
