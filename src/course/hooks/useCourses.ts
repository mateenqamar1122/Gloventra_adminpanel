import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Types
export interface CourseDB {
  id: string;
  title: string;
  description: string | null;
  short_description: string | null;
  thumbnail: string | null;
  instructor_id: string;
  category: string;
  level: string;
  price: number;
  original_price: number | null;
  duration: string | null;
  total_lectures: number | null;
  total_students: number | null;
  language: string | null;
  is_published: boolean | null;
  is_featured: boolean | null;
  requirements: string[] | null;
  what_you_will_learn: string[] | null;
  tags: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface CourseModuleDB {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface CourseLessonDB {
  id: string;
  module_id: string;
  title: string;
  type: string;
  duration: string | null;
  content_url: string | null;
  description: string | null;
  order_index: number;
  is_preview: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface CourseEnrollmentDB {
  id: string;
  course_id: string;
  user_id: string;
  status: string;
  progress: number | null;
  enrolled_at: string;
  completed_at: string | null;
  last_accessed_at: string | null;
}

export interface CourseReviewDB {
  id: string;
  course_id: string;
  user_id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  helpful_count: number | null;
  created_at: string;
  updated_at: string;
}

// Create course input
export interface CreateCourseInput {
  title: string;
  description?: string;
  short_description?: string;
  thumbnail?: string;
  category?: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  price?: number;
  original_price?: number;
  duration?: string;
  language?: string;
  requirements?: string[];
  what_you_will_learn?: string[];
  tags?: string[];
  is_published?: boolean;
  is_featured?: boolean;
}

// Hook for fetching all published courses
export const useCourses = () => {
  const [courses, setCourses] = useState<CourseDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('courses')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setCourses(data || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch courses';
      setError(message);
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return { courses, loading, error, refetch: fetchCourses };
};

// Hook for fetching a single course with modules and lessons
export const useCourseDetails = (courseId: string | undefined) => {
  const [course, setCourse] = useState<CourseDB | null>(null);
  const [modules, setModules] = useState<(CourseModuleDB & { lessons: CourseLessonDB[] })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourseDetails = useCallback(async () => {
    if (!courseId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch course
      const { data: courseData, error: courseError } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .maybeSingle();

      if (courseError) throw courseError;
      if (!courseData) {
        setError('Course not found');
        setLoading(false);
        return;
      }

      setCourse(courseData);

      // Fetch modules
      const { data: modulesData, error: modulesError } = await supabase
        .from('course_modules')
        .select('*')
        .eq('course_id', courseId)
        .order('order_index', { ascending: true });

      if (modulesError) throw modulesError;

      // Fetch lessons for each module
      const modulesWithLessons = await Promise.all(
        (modulesData || []).map(async (module) => {
          const { data: lessonsData, error: lessonsError } = await supabase
            .from('course_lessons')
            .select('*')
            .eq('module_id', module.id)
            .order('order_index', { ascending: true });

          if (lessonsError) throw lessonsError;

          return {
            ...module,
            lessons: lessonsData || []
          };
        })
      );

      setModules(modulesWithLessons);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch course details';
      setError(message);
      console.error('Error fetching course details:', err);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchCourseDetails();
  }, [fetchCourseDetails]);

  return { course, modules, loading, error, refetch: fetchCourseDetails };
};

// Hook for managing courses (CRUD operations)
export const useCourseManagement = () => {
  const [loading, setLoading] = useState(false);

  const createCourse = async (input: CreateCourseInput) => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('You must be logged in to create a course');

      const { data, error } = await supabase
        .from('courses')
        .insert({
          ...input,
          instructor_id: user.id
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Course created successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create course';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateCourse = async (courseId: string, input: Partial<CreateCourseInput>) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('courses')
        .update(input)
        .eq('id', courseId)
        .select()
        .single();

      if (error) throw error;
      toast.success('Course updated successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update course';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (courseId: string) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', courseId);

      if (error) throw error;
      toast.success('Course deleted successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete course';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const publishCourse = async (courseId: string, publish: boolean) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('courses')
        .update({ is_published: publish })
        .eq('id', courseId)
        .select()
        .single();

      if (error) throw error;
      toast.success(publish ? 'Course published!' : 'Course unpublished');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update course';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createCourse, updateCourse, deleteCourse, publishCourse, loading };
};

// Hook for managing course modules
export const useModuleManagement = () => {
  const [loading, setLoading] = useState(false);

  const createModule = async (courseId: string, title: string, description?: string, orderIndex?: number) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('course_modules')
        .insert({
          course_id: courseId,
          title,
          description,
          order_index: orderIndex || 0
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Module created successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create module';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateModule = async (moduleId: string, input: { title?: string; description?: string; order_index?: number }) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('course_modules')
        .update(input)
        .eq('id', moduleId)
        .select()
        .single();

      if (error) throw error;
      toast.success('Module updated successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update module';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteModule = async (moduleId: string) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('course_modules')
        .delete()
        .eq('id', moduleId);

      if (error) throw error;
      toast.success('Module deleted successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete module';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createModule, updateModule, deleteModule, loading };
};

// Hook for managing course lessons
export const useLessonManagement = () => {
  const [loading, setLoading] = useState(false);

  const createLesson = async (
    moduleId: string,
    input: {
      title: string;
      type?: 'video' | 'quiz' | 'assignment' | 'pdf' | 'reading';
      duration?: string;
      content_url?: string;
      description?: string;
      order_index?: number;
      is_preview?: boolean;
    }
  ) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('course_lessons')
        .insert({
          module_id: moduleId,
          ...input
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Lesson created successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create lesson';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateLesson = async (lessonId: string, input: Partial<{
    title: string;
    type: string;
    duration: string;
    content_url: string;
    description: string;
    order_index: number;
    is_preview: boolean;
  }>) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('course_lessons')
        .update(input)
        .eq('id', lessonId)
        .select()
        .single();

      if (error) throw error;
      toast.success('Lesson updated successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update lesson';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteLesson = async (lessonId: string) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('course_lessons')
        .delete()
        .eq('id', lessonId);

      if (error) throw error;
      toast.success('Lesson deleted successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete lesson';
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createLesson, updateLesson, deleteLesson, loading };
};

// Hook for course enrollment
export const useCourseEnrollment = (courseId: string | undefined) => {
  const [enrollment, setEnrollment] = useState<CourseEnrollmentDB | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchEnrollment = useCallback(async () => {
    if (!courseId) {
      setLoading(false);
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('course_enrollments')
        .select('*')
        .eq('course_id', courseId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;
      setEnrollment(data);
    } catch (err) {
      console.error('Error fetching enrollment:', err);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchEnrollment();
  }, [fetchEnrollment]);

  const enroll = async () => {
    if (!courseId) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('You must be logged in to enroll');
        return;
      }

      const { data, error } = await supabase
        .from('course_enrollments')
        .insert({
          course_id: courseId,
          user_id: user.id,
          status: 'enrolled'
        })
        .select()
        .single();

      if (error) throw error;
      setEnrollment(data);
      toast.success('Successfully enrolled!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to enroll';
      toast.error(message);
      throw err;
    }
  };

  const updateProgress = async (progress: number, status?: 'enrolled' | 'in_progress' | 'completed') => {
    if (!enrollment) return;

    try {
      const updateData: Partial<CourseEnrollmentDB> = {
        progress,
        last_accessed_at: new Date().toISOString()
      };

      if (status) {
        updateData.status = status;
      }

      if (status === 'completed') {
        updateData.completed_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('course_enrollments')
        .update(updateData)
        .eq('id', enrollment.id)
        .select()
        .single();

      if (error) throw error;
      setEnrollment(data);
      return data;
    } catch (err) {
      console.error('Error updating progress:', err);
      throw err;
    }
  };

  return { enrollment, loading, enroll, updateProgress, refetch: fetchEnrollment };
};

// Hook for fetching user's enrolled courses
export const useMyEnrollments = () => {
  const [enrollments, setEnrollments] = useState<(CourseEnrollmentDB & { course: CourseDB })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnrollments = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('course_enrollments')
        .select('*, course:courses(*)')
        .eq('user_id', user.id)
        .order('enrolled_at', { ascending: false });

      if (fetchError) throw fetchError;
      
      // Transform the data to match our type
      const transformed = (data || []).map(item => ({
        ...item,
        course: item.course as unknown as CourseDB
      }));
      
      setEnrollments(transformed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch enrollments';
      setError(message);
      console.error('Error fetching enrollments:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  return { enrollments, loading, error, refetch: fetchEnrollments };
};

// Hook for instructor's courses
export const useInstructorCourses = () => {
  const [courses, setCourses] = useState<CourseDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('courses')
        .select('*')
        .eq('instructor_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setCourses(data || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch courses';
      setError(message);
      console.error('Error fetching instructor courses:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return { courses, loading, error, refetch: fetchCourses };
};

// Hook for course reviews
export const useCourseReviews = (courseId: string | undefined) => {
  const [reviews, setReviews] = useState<CourseReviewDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReviews = useCallback(async () => {
    if (!courseId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('course_reviews')
        .select('*')
        .eq('course_id', courseId)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setReviews(data || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch reviews';
      setError(message);
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const addReview = async (rating: number, title?: string, comment?: string) => {
    if (!courseId) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('You must be logged in to leave a review');
        return;
      }

      const { data, error } = await supabase
        .from('course_reviews')
        .insert({
          course_id: courseId,
          user_id: user.id,
          rating,
          title,
          comment
        })
        .select()
        .single();

      if (error) throw error;
      setReviews(prev => [data, ...prev]);
      toast.success('Review added successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add review';
      toast.error(message);
      throw err;
    }
  };

  const updateReview = async (reviewId: string, rating: number, title?: string, comment?: string) => {
    try {
      const { data, error } = await supabase
        .from('course_reviews')
        .update({ rating, title, comment })
        .eq('id', reviewId)
        .select()
        .single();

      if (error) throw error;
      setReviews(prev => prev.map(r => r.id === reviewId ? data : r));
      toast.success('Review updated successfully!');
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update review';
      toast.error(message);
      throw err;
    }
  };

  const deleteReview = async (reviewId: string) => {
    try {
      const { error } = await supabase
        .from('course_reviews')
        .delete()
        .eq('id', reviewId);

      if (error) throw error;
      setReviews(prev => prev.filter(r => r.id !== reviewId));
      toast.success('Review deleted successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete review';
      toast.error(message);
      throw err;
    }
  };

  return { reviews, loading, error, addReview, updateReview, deleteReview, refetch: fetchReviews };
};
