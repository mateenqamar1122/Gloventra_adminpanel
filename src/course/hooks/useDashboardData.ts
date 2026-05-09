import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

// Types
export interface EnrolledCourse {
  id: string;
  title: string;
  thumbnail: string | null;
  category: string;
  instructor_id: string;
  progress: number;
  last_accessed_at: Date | null;
  completed_at: Date | null;
  status: string;
}

export interface Certificate {
  id: string;
  course_id: string;
  course_title: string;
  certificate_number: string;
  issued_at: Date;
  certificate_url: string | null;
}

export interface Quiz {
  id: string;
  title: string;
  description: string | null;
  lesson_id: string;
  course_id: string;
  course_title: string;
  passing_score: number;
  time_limit_minutes: number | null;
  attempts_count: number;
  best_score: number | null;
  passed: boolean;
}

export interface Assignment {
  id: string;
  title: string;
  description: string | null;
  lesson_id: string;
  course_id: string;
  course_title: string;
  max_score: number;
  submission_status: string | null;
  submission_score: number | null;
}

export interface Resource {
  id: string;
  title: string;
  description: string | null;
  resource_type: string;
  resource_url: string;
  file_size: number | null;
  course_id: string;
  course_title: string;
}

// Fetch enrolled courses with progress
export function useEnrolledCourses() {
  return useQuery({
    queryKey: ['enrolled-courses'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from('course_enrollments')
        .select(`
          id,
          progress,
          status,
          last_accessed_at,
          completed_at,
          course:courses(
            id,
            title,
            thumbnail,
            category,
            instructor_id
          )
        `)
        .eq('user_id', user.id)
        .order('last_accessed_at', { ascending: false });

      if (error) throw error;

      return (data || []).map((enrollment) => ({
        id: enrollment.course?.id || '',
        title: enrollment.course?.title || '',
        thumbnail: enrollment.course?.thumbnail,
        category: enrollment.course?.category || '',
        instructor_id: enrollment.course?.instructor_id || '',
        progress: enrollment.progress || 0,
        last_accessed_at: enrollment.last_accessed_at ? new Date(enrollment.last_accessed_at) : null,
        completed_at: enrollment.completed_at ? new Date(enrollment.completed_at) : null,
        status: enrollment.status,
      })) as EnrolledCourse[];
    },
  });
}

// Fetch user certificates
export function useCertificates() {
  return useQuery({
    queryKey: ['certificates'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from('certificates')
        .select(`
          id,
          course_id,
          certificate_number,
          issued_at,
          certificate_url,
          course:courses(title)
        `)
        .eq('user_id', user.id)
        .order('issued_at', { ascending: false });

      if (error) throw error;

      return (data || []).map((cert) => ({
        id: cert.id,
        course_id: cert.course_id,
        course_title: cert.course?.title || '',
        certificate_number: cert.certificate_number,
        issued_at: new Date(cert.issued_at),
        certificate_url: cert.certificate_url,
      })) as Certificate[];
    },
  });
}

// Fetch available quizzes for enrolled courses
export function useAvailableQuizzes() {
  return useQuery({
    queryKey: ['available-quizzes'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      // Get enrolled course IDs
      const { data: enrollments } = await supabase
        .from('course_enrollments')
        .select('course_id')
        .eq('user_id', user.id);

      if (!enrollments?.length) return [];

      const courseIds = enrollments.map(e => e.course_id);

      // Get quizzes for enrolled courses
      const { data: quizzes, error } = await supabase
        .from('quizzes')
        .select(`
          id,
          title,
          description,
          lesson_id,
          passing_score,
          time_limit_minutes,
          lesson:course_lessons(
            module:course_modules(
              course:courses(id, title)
            )
          )
        `)
        .eq('is_published', true);

      if (error) throw error;

      // Get user's quiz attempts
      const { data: attempts } = await supabase
        .from('quiz_attempts')
        .select('quiz_id, score, passed')
        .eq('user_id', user.id);

      const attemptsByQuiz = (attempts || []).reduce((acc, att) => {
        if (!acc[att.quiz_id]) {
          acc[att.quiz_id] = { count: 0, bestScore: 0, passed: false };
        }
        acc[att.quiz_id].count++;
        acc[att.quiz_id].bestScore = Math.max(acc[att.quiz_id].bestScore, att.score || 0);
        acc[att.quiz_id].passed = acc[att.quiz_id].passed || att.passed;
        return acc;
      }, {} as Record<string, { count: number; bestScore: number; passed: boolean }>);

      return (quizzes || [])
        .filter(q => {
          const courseId = q.lesson?.module?.course?.id;
          return courseId && courseIds.includes(courseId);
        })
        .map(q => ({
          id: q.id,
          title: q.title,
          description: q.description,
          lesson_id: q.lesson_id,
          course_id: q.lesson?.module?.course?.id || '',
          course_title: q.lesson?.module?.course?.title || '',
          passing_score: q.passing_score || 70,
          time_limit_minutes: q.time_limit_minutes,
          attempts_count: attemptsByQuiz[q.id]?.count || 0,
          best_score: attemptsByQuiz[q.id]?.bestScore || null,
          passed: attemptsByQuiz[q.id]?.passed || false,
        })) as Quiz[];
    },
  });
}

// Fetch available assignments for enrolled courses
export function useAvailableAssignments() {
  return useQuery({
    queryKey: ['available-assignments'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      // Get enrolled course IDs
      const { data: enrollments } = await supabase
        .from('course_enrollments')
        .select('course_id')
        .eq('user_id', user.id);

      if (!enrollments?.length) return [];

      const courseIds = enrollments.map(e => e.course_id);

      // Get assignments for enrolled courses
      const { data: assignments, error } = await supabase
        .from('assignments')
        .select(`
          id,
          title,
          description,
          lesson_id,
          max_score,
          lesson:course_lessons(
            module:course_modules(
              course:courses(id, title)
            )
          )
        `)
        .eq('is_published', true);

      if (error) throw error;

      // Get user's submissions
      const { data: submissions } = await supabase
        .from('assignment_submissions')
        .select('assignment_id, status, score')
        .eq('user_id', user.id);

      const submissionsByAssignment = (submissions || []).reduce((acc, sub) => {
        acc[sub.assignment_id] = { status: sub.status, score: sub.score };
        return acc;
      }, {} as Record<string, { status: string | null; score: number | null }>);

      return (assignments || [])
        .filter(a => {
          const courseId = a.lesson?.module?.course?.id;
          return courseId && courseIds.includes(courseId);
        })
        .map(a => ({
          id: a.id,
          title: a.title,
          description: a.description,
          lesson_id: a.lesson_id,
          course_id: a.lesson?.module?.course?.id || '',
          course_title: a.lesson?.module?.course?.title || '',
          max_score: a.max_score || 100,
          submission_status: submissionsByAssignment[a.id]?.status || null,
          submission_score: submissionsByAssignment[a.id]?.score || null,
        })) as Assignment[];
    },
  });
}

// Fetch resources for enrolled courses
export function useAvailableResources() {
  return useQuery({
    queryKey: ['available-resources'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      // Get enrolled course IDs
      const { data: enrollments } = await supabase
        .from('course_enrollments')
        .select('course_id')
        .eq('user_id', user.id);

      if (!enrollments?.length) return [];

      const courseIds = enrollments.map(e => e.course_id);

      // Get resources for enrolled courses
      const { data, error } = await supabase
        .from('course_resources')
        .select(`
          id,
          title,
          description,
          resource_type,
          resource_url,
          file_size,
          course_id,
          course:courses(title)
        `)
        .in('course_id', courseIds)
        .order('order_index');

      if (error) throw error;

      return (data || []).map(r => ({
        id: r.id,
        title: r.title,
        description: r.description,
        resource_type: r.resource_type,
        resource_url: r.resource_url,
        file_size: r.file_size,
        course_id: r.course_id,
        course_title: r.course?.title || '',
      })) as Resource[];
    },
  });
}

// Enroll in a course
export function useEnrollInCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: string) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { error } = await supabase
        .from('course_enrollments')
        .insert({
          course_id: courseId,
          user_id: user.id,
          status: 'enrolled',
          progress: 0,
        });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrolled-courses'] });
    },
  });
}

// Update course progress
export function useUpdateProgress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ courseId, progress }: { courseId: string; progress: number }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const updateData: Record<string, unknown> = {
        progress,
        last_accessed_at: new Date().toISOString(),
      };

      if (progress === 100) {
        updateData.status = 'completed';
        updateData.completed_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('course_enrollments')
        .update(updateData)
        .eq('course_id', courseId)
        .eq('user_id', user.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrolled-courses'] });
    },
  });
}

// Generate certificate for completed course
export function useGenerateCertificate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: string) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Generate unique certificate number
      const certificateNumber = `CERT-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

      const { error } = await supabase
        .from('certificates')
        .insert({
          course_id: courseId,
          user_id: user.id,
          certificate_number: certificateNumber,
        });

      if (error) throw error;

      return certificateNumber;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificates'] });
    },
  });
}
