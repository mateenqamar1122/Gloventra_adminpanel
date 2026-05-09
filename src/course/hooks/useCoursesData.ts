import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface CourseWithModules {
  id: string;
  title: string;
  short_description: string | null;
  description: string | null;
  thumbnail: string | null;
  category: string;
  level: string;
  price: number;
  original_price: number | null;
  duration: string | null;
  total_lectures: number | null;
  total_students: number | null;
  is_featured: boolean | null;
  is_published: boolean | null;
  language: string | null;
  tags: string[] | null;
  what_you_will_learn: string[] | null;
  requirements: string[] | null;
  instructor_id: string;
  created_at: string;
  updated_at: string;
  modules?: CourseModuleWithLessons[];
  enrollment_status?: string | null;
  enrollment_progress?: number;
  completed_lessons_count?: number;
  total_lessons_count?: number;
}

export interface CourseModuleWithLessons {
  id: string;
  title: string;
  description: string | null;
  order_index: number;
  lessons: CourseLesson[];
}

export interface CourseLesson {
  id: string;
  title: string;
  type: string;
  duration: string | null;
  order_index: number;
  is_preview: boolean | null;
  content_url: string | null;
  is_completed?: boolean;
}

// Fetch all published courses
export function usePublishedCourses() {
  return useQuery({
    queryKey: ['published-courses'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();

      // Fetch courses
      const { data: courses, error } = await supabase
        .from('courses')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // If user is logged in, fetch their enrollments
      let enrollmentMap: Record<string, { status: string; progress: number }> = {};
      if (user) {
        const { data: enrollments } = await supabase
          .from('course_enrollments')
          .select('course_id, status, progress')
          .eq('user_id', user.id);

        enrollmentMap = (enrollments || []).reduce((acc, e) => {
          acc[e.course_id] = { status: e.status, progress: e.progress || 0 };
          return acc;
        }, {} as Record<string, { status: string; progress: number }>);
      }

      return (courses || []).map((course) => ({
        ...course,
        enrollment_status: enrollmentMap[course.id]?.status || null,
        enrollment_progress: enrollmentMap[course.id]?.progress || 0,
      })) as CourseWithModules[];
    },
  });
}

// Fetch single course with modules and lessons
export function useCourseWithModules(courseId: string) {
  return useQuery({
    queryKey: ['course-details', courseId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();

      // Fetch course
      const { data: course, error: courseError } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .maybeSingle();

      if (courseError) throw courseError;
      if (!course) return null;

      // Fetch modules with lessons
      const { data: modules, error: modulesError } = await supabase
        .from('course_modules')
        .select(`
          id,
          title,
          description,
          order_index,
          lessons:course_lessons(
            id,
            title,
            type,
            duration,
            order_index,
            is_preview,
            content_url
          )
        `)
        .eq('course_id', courseId)
        .order('order_index');

      if (modulesError) throw modulesError;

      // Fetch lesson progress if user is logged in
      let lessonProgressMap: Record<string, boolean> = {};
      let enrollmentStatus: string | null = null;
      let enrollmentProgress = 0;

      if (user) {
        // Get enrollment
        const { data: enrollment } = await supabase
          .from('course_enrollments')
          .select('status, progress')
          .eq('course_id', courseId)
          .eq('user_id', user.id)
          .maybeSingle();

        if (enrollment) {
          enrollmentStatus = enrollment.status;
          enrollmentProgress = enrollment.progress || 0;
        }

        // Get lesson progress
        const lessonIds = (modules || []).flatMap(m => 
          (m.lessons || []).map(l => l.id)
        );

        if (lessonIds.length > 0) {
          const { data: progress } = await supabase
            .from('lesson_progress')
            .select('lesson_id, is_completed')
            .eq('user_id', user.id)
            .in('lesson_id', lessonIds);

          lessonProgressMap = (progress || []).reduce((acc, p) => {
            acc[p.lesson_id] = p.is_completed || false;
            return acc;
          }, {} as Record<string, boolean>);
        }
      }

      // Map modules with lesson progress
      const modulesWithProgress = (modules || []).map(module => ({
        ...module,
        lessons: (module.lessons || [])
          .sort((a, b) => a.order_index - b.order_index)
          .map(lesson => ({
            ...lesson,
            is_completed: lessonProgressMap[lesson.id] || false,
          })),
      })).sort((a, b) => a.order_index - b.order_index);

      // Calculate total and completed lessons
      const totalLessons = modulesWithProgress.reduce(
        (acc, m) => acc + m.lessons.length, 0
      );
      const completedLessons = modulesWithProgress.reduce(
        (acc, m) => acc + m.lessons.filter(l => l.is_completed).length, 0
      );

      return {
        ...course,
        modules: modulesWithProgress,
        enrollment_status: enrollmentStatus,
        enrollment_progress: enrollmentProgress,
        total_lessons_count: totalLessons,
        completed_lessons_count: completedLessons,
      } as CourseWithModules;
    },
    enabled: !!courseId,
  });
}

// Enroll in a course
export function useEnrollCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: string) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Please log in to enroll');

      // Check if already enrolled
      const { data: existing } = await supabase
        .from('course_enrollments')
        .select('id')
        .eq('course_id', courseId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (existing) {
        throw new Error('Already enrolled in this course');
      }

      const { error } = await supabase
        .from('course_enrollments')
        .insert({
          course_id: courseId,
          user_id: user.id,
          status: 'enrolled',
          progress: 0,
        });

      if (error) throw error;
      return courseId;
    },
    onSuccess: (courseId) => {
      toast.success('Successfully enrolled!');
      queryClient.invalidateQueries({ queryKey: ['published-courses'] });
      queryClient.invalidateQueries({ queryKey: ['course-details', courseId] });
      queryClient.invalidateQueries({ queryKey: ['enrolled-courses'] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

// Mark lesson as completed
export function useMarkLessonComplete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ lessonId, courseId }: { lessonId: string; courseId: string }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Upsert lesson progress
      const { error } = await supabase
        .from('lesson_progress')
        .upsert({
          lesson_id: lessonId,
          user_id: user.id,
          is_completed: true,
          completed_at: new Date().toISOString(),
        }, {
          onConflict: 'lesson_id,user_id',
        });

      if (error) throw error;

      // Get course details to recalculate progress
      const { data: modules } = await supabase
        .from('course_modules')
        .select(`
          id,
          lessons:course_lessons(id)
        `)
        .eq('course_id', courseId);

      const allLessonIds = (modules || []).flatMap(m => 
        (m.lessons || []).map(l => l.id)
      );

      const { data: completedLessons } = await supabase
        .from('lesson_progress')
        .select('lesson_id')
        .eq('user_id', user.id)
        .eq('is_completed', true)
        .in('lesson_id', allLessonIds);

      const progress = allLessonIds.length > 0
        ? Math.round(((completedLessons?.length || 0) / allLessonIds.length) * 100)
        : 0;

      // Update enrollment progress
      await supabase
        .from('course_enrollments')
        .update({
          progress,
          status: progress === 100 ? 'completed' : 'in_progress',
          last_accessed_at: new Date().toISOString(),
          ...(progress === 100 ? { completed_at: new Date().toISOString() } : {}),
        })
        .eq('course_id', courseId)
        .eq('user_id', user.id);

      return { progress, courseId };
    },
    onSuccess: ({ courseId }) => {
      queryClient.invalidateQueries({ queryKey: ['course-details', courseId] });
      queryClient.invalidateQueries({ queryKey: ['enrolled-courses'] });
    },
  });
}
