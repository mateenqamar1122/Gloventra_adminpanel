import { useState, useEffect, useMemo, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface JobFromDB {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  job_type: string | null;
  experience_level: string | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  is_remote: boolean | null;
  is_active: boolean | null;
  requirements: string[] | null;
  skills: string[] | null;
  application_deadline: string | null;
  created_at: string;
  company: {
    id: string;
    name: string;
    logo_url: string | null;
    industry: string | null;
    size: string | null;
    location: string | null;
    website: string | null;
    description: string | null;
  };
}

export interface JobFilters {
  search: string;
  salaryMin: number;
  salaryMax: number;
  experience: string[];
  type: string[];
  remote: boolean | null;
  location: string;
}

export const defaultFilters: JobFilters = {
  search: '',
  salaryMin: 0,
  salaryMax: 500000,
  experience: [],
  type: [],
  remote: null,
  location: '',
};

export function useJobsSupabase() {
  const [jobs, setJobs] = useState<JobFromDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<JobFilters>(defaultFilters);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('jobs')
        .select(`
          *,
          company:companies(*)
        `)
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setJobs((data as unknown as JobFromDB[]) || []);
    } catch (error: any) {
      toast.error('Failed to load jobs');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          job.title.toLowerCase().includes(searchLower) ||
          job.company?.name?.toLowerCase().includes(searchLower) ||
          job.skills?.some((tag) => tag.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }

      if (job.salary_max && (job.salary_max < filters.salaryMin || job.salary_max > filters.salaryMax)) {
        return false;
      }

      if (filters.experience.length > 0 && job.experience_level && !filters.experience.includes(job.experience_level)) {
        return false;
      }

      if (filters.type.length > 0 && job.job_type && !filters.type.includes(job.job_type)) {
        return false;
      }

      if (filters.remote !== null && job.is_remote !== filters.remote) {
        return false;
      }

      if (filters.location && job.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [jobs, filters]);

  const toggleBookmark = useCallback((jobId: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(jobId)) {
        next.delete(jobId);
      } else {
        next.add(jobId);
      }
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (jobId: string) => bookmarkedIds.has(jobId),
    [bookmarkedIds]
  );

  const getJobById = useCallback(
    (jobId: string) => jobs.find((job) => job.id === jobId),
    [jobs]
  );

  const updateFilters = useCallback((newFilters: Partial<JobFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  return {
    jobs: filteredJobs,
    allJobs: jobs,
    loading,
    filters,
    updateFilters,
    resetFilters,
    toggleBookmark,
    isBookmarked,
    getJobById,
    bookmarkedCount: bookmarkedIds.size,
    refetch: fetchJobs,
  };
}

export function useApplicationsSupabase() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('job_applications')
        .select(`
          *,
          job:jobs(*, company:companies(*))
        `)
        .eq('applicant_id', user.id)
        .order('applied_at', { ascending: false });

      if (error) throw error;
      setApplications(data || []);
    } catch (error: any) {
      toast.error('Failed to load applications');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const applyToJob = async (jobId: string, coverLetter: string, resumeUrl: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please log in to apply');
        return null;
      }

      const { data, error } = await supabase
        .from('job_applications')
        .insert({
          job_id: jobId,
          applicant_id: user.id,
          cover_letter: coverLetter,
          resume_url: resumeUrl,
          status: 'pending',
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Application submitted successfully!');
      fetchApplications();
      return data;
    } catch (error: any) {
      toast.error('Failed to submit application');
      console.error(error);
      return null;
    }
  };

  const hasApplied = useCallback(
    (jobId: string) => applications.some((app) => app.job_id === jobId),
    [applications]
  );

  const getApplicationStats = useCallback(() => {
    return {
      total: applications.length,
      submitted: applications.filter((a) => a.status === 'pending').length,
      reviewing: applications.filter((a) => a.status === 'reviewing').length,
      interview: applications.filter((a) => a.status === 'interview').length,
      rejected: applications.filter((a) => a.status === 'rejected').length,
      hired: applications.filter((a) => a.status === 'hired').length,
    };
  }, [applications]);

  return {
    applications,
    loading,
    applyToJob,
    hasApplied,
    getApplicationStats,
    refetch: fetchApplications,
  };
}
