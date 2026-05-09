import { useState, useMemo, useCallback } from 'react';
import { Job, JobFilters, JobApplication, SavedResume, defaultFilters } from '../types';
import { mockJobs, mockApplications, mockResumes } from '../data/mockJobs';

export function useJobs() {
  const [jobs] = useState<Job[]>(mockJobs);
  const [filters, setFilters] = useState<JobFilters>(defaultFilters);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          job.title.toLowerCase().includes(searchLower) ||
          job.company.name.toLowerCase().includes(searchLower) ||
          job.tags.some((tag) => tag.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }

      // Salary filter
      const jobSalaryYearly =
        job.salary.period === 'yearly'
          ? job.salary.max
          : job.salary.period === 'monthly'
          ? job.salary.max * 12
          : job.salary.max * 2080;
      if (jobSalaryYearly < filters.salaryMin || jobSalaryYearly > filters.salaryMax) {
        return false;
      }

      // Experience filter
      if (filters.experience.length > 0 && !filters.experience.includes(job.experience)) {
        return false;
      }

      // Type filter
      if (filters.type.length > 0 && !filters.type.includes(job.type)) {
        return false;
      }

      // Remote filter
      if (filters.remote !== null && job.remote !== filters.remote) {
        return false;
      }

      // Location filter
      if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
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
    filters,
    updateFilters,
    resetFilters,
    toggleBookmark,
    isBookmarked,
    getJobById,
    bookmarkedCount: bookmarkedIds.size,
  };
}

export function useApplications() {
  const [applications, setApplications] = useState<JobApplication[]>(mockApplications);

  const applyToJob = useCallback(
    (job: Job, coverNote: string, resumeUrl: string, resumeName: string) => {
      const newApplication: JobApplication = {
        id: Date.now().toString(),
        jobId: job.id,
        job,
        appliedAt: new Date().toISOString().split('T')[0],
        status: 'submitted',
        coverNote,
        resumeUrl,
        resumeName,
      };
      setApplications((prev) => [newApplication, ...prev]);
      return newApplication;
    },
    []
  );

  const hasApplied = useCallback(
    (jobId: string) => applications.some((app) => app.jobId === jobId),
    [applications]
  );

  const getApplicationStats = useCallback(() => {
    return {
      total: applications.length,
      submitted: applications.filter((a) => a.status === 'submitted').length,
      reviewing: applications.filter((a) => a.status === 'reviewing').length,
      interview: applications.filter((a) => a.status === 'interview').length,
      rejected: applications.filter((a) => a.status === 'rejected').length,
      hired: applications.filter((a) => a.status === 'hired').length,
    };
  }, [applications]);

  return {
    applications,
    applyToJob,
    hasApplied,
    getApplicationStats,
  };
}

export function useResumes() {
  const [resumes, setResumes] = useState<SavedResume[]>(mockResumes);

  const addResume = useCallback((file: File) => {
    const newResume: SavedResume = {
      id: Date.now().toString(),
      name: file.name,
      url: URL.createObjectURL(file),
      uploadedAt: new Date().toISOString().split('T')[0],
      size: file.size,
      isDefault: resumes.length === 0,
    };
    setResumes((prev) => [...prev, newResume]);
    return newResume;
  }, [resumes.length]);

  const deleteResume = useCallback((resumeId: string) => {
    setResumes((prev) => {
      const updated = prev.filter((r) => r.id !== resumeId);
      // If we deleted the default, make the first one default
      if (updated.length > 0 && !updated.some((r) => r.isDefault)) {
        updated[0].isDefault = true;
      }
      return updated;
    });
  }, []);

  const setDefaultResume = useCallback((resumeId: string) => {
    setResumes((prev) =>
      prev.map((r) => ({
        ...r,
        isDefault: r.id === resumeId,
      }))
    );
  }, []);

  const getDefaultResume = useCallback(
    () => resumes.find((r) => r.isDefault),
    [resumes]
  );

  return {
    resumes,
    addResume,
    deleteResume,
    setDefaultResume,
    getDefaultResume,
  };
}
