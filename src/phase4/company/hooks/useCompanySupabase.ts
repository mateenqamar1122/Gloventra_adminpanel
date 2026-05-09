import { useState, useEffect, useMemo, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface CompanyFromDB {
  id: string;
  name: string;
  logo_url: string | null;
  industry: string | null;
  size: string | null;
  location: string | null;
  website: string | null;
  description: string | null;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

export interface JobPostingFromDB {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  job_type: string | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  requirements: string[] | null;
  is_active: boolean | null;
  created_at: string;
  applicants_count?: number;
}

export interface ApplicantFromDB {
  id: string;
  job_id: string;
  applicant_id: string;
  cover_letter: string | null;
  resume_url: string | null;
  status: string | null;
  notes: string | null;
  applied_at: string;
  job?: JobPostingFromDB;
  profile?: {
    full_name: string | null;
    email: string | null;
    avatar_url: string | null;
  };
}

export interface CreateJobFormData {
  title: string;
  description: string;
  location: string;
  type: string;
  salaryMin: string;
  salaryMax: string;
  requirements: string[];
}

export function useCompanySupabase() {
  const [company, setCompany] = useState<CompanyFromDB | null>(null);
  const [jobs, setJobs] = useState<JobPostingFromDB[]>([]);
  const [applicants, setApplicants] = useState<ApplicantFromDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');

  useEffect(() => {
    fetchCompanyData();
  }, []);

  const fetchCompanyData = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch company
      const { data: companyData, error: companyError } = await supabase
        .from('companies')
        .select('*')
        .eq('owner_id', user.id)
        .single();

      if (companyError && companyError.code !== 'PGRST116') {
        throw companyError;
      }

      if (companyData) {
        setCompany(companyData as CompanyFromDB);
        await fetchJobs(companyData.id);
        await fetchApplicants(companyData.id);
      }
    } catch (error: any) {
      console.error('Failed to fetch company data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobs = async (companyId: string) => {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('company_id', companyId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    // Get applicant counts for each job
    const jobsWithCounts = await Promise.all(
      (data || []).map(async (job) => {
        const { count } = await supabase
          .from('job_applications')
          .select('*', { count: 'exact', head: true })
          .eq('job_id', job.id);
        
        return { ...job, applicants_count: count || 0 };
      })
    );

    setJobs(jobsWithCounts as JobPostingFromDB[]);
  };

  const fetchApplicants = async (companyId: string) => {
    const { data: jobsData } = await supabase
      .from('jobs')
      .select('id')
      .eq('company_id', companyId);

    if (!jobsData?.length) return;

    const jobIds = jobsData.map(j => j.id);

    const { data, error } = await supabase
      .from('job_applications')
      .select(`
        *,
        job:jobs(*)
      `)
      .in('job_id', jobIds)
      .order('applied_at', { ascending: false });

    if (error) throw error;

    // Get profiles for applicants
    const applicantsWithProfiles = await Promise.all(
      (data || []).map(async (app) => {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('full_name, email, avatar_url')
          .eq('user_id', app.applicant_id)
          .single();

        return { ...app, profile: profileData };
      })
    );

    setApplicants(applicantsWithProfiles as ApplicantFromDB[]);
  };

  const createCompany = async (companyData: { name: string; industry?: string; location?: string; description?: string; website?: string; size?: string }) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please log in to create a company');
        return null;
      }

      const { data, error } = await supabase
        .from('companies')
        .insert({
          name: companyData.name,
          industry: companyData.industry || null,
          location: companyData.location || null,
          description: companyData.description || null,
          website: companyData.website || null,
          size: companyData.size || null,
          owner_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Company created successfully!');
      setCompany(data as CompanyFromDB);
      return data;
    } catch (error: any) {
      toast.error('Failed to create company');
      console.error(error);
      return null;
    }
  };

  const createJob = async (formData: CreateJobFormData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || !company) {
        toast.error('Please create a company first');
        return null;
      }

      const { data, error } = await supabase
        .from('jobs')
        .insert({
          company_id: company.id,
          posted_by: user.id,
          title: formData.title,
          description: formData.description,
          location: formData.location,
          job_type: formData.type,
          salary_min: parseInt(formData.salaryMin) || null,
          salary_max: parseInt(formData.salaryMax) || null,
          requirements: formData.requirements,
          is_active: true,
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Job posted successfully!');
      await fetchJobs(company.id);
      return data;
    } catch (error: any) {
      toast.error('Failed to post job');
      console.error(error);
      return null;
    }
  };

  const updateJobStatus = async (jobId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('jobs')
        .update({ is_active: isActive })
        .eq('id', jobId);

      if (error) throw error;
      toast.success(`Job ${isActive ? 'activated' : 'paused'}`);
      if (company) await fetchJobs(company.id);
    } catch (error: any) {
      toast.error('Failed to update job status');
      console.error(error);
    }
  };

  const updateApplicantStatus = async (applicantId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('job_applications')
        .update({ status })
        .eq('id', applicantId);

      if (error) throw error;
      toast.success(`Applicant status updated to ${status}`);
      if (company) await fetchApplicants(company.id);
    } catch (error: any) {
      toast.error('Failed to update applicant status');
      console.error(error);
    }
  };

  const updateApplicantNotes = async (applicantId: string, notes: string) => {
    try {
      const { error } = await supabase
        .from('job_applications')
        .update({ notes })
        .eq('id', applicantId);

      if (error) throw error;
      toast.success('Notes saved');
      setApplicants(prev => prev.map(a => 
        a.id === applicantId ? { ...a, notes } : a
      ));
    } catch (error: any) {
      toast.error('Failed to save notes');
      console.error(error);
    }
  };

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const matchesJob = selectedJobFilter === 'all' || applicant.job_id === selectedJobFilter;
      const matchesStatus = selectedStatusFilter === 'all' || applicant.status === selectedStatusFilter;
      return matchesJob && matchesStatus;
    });
  }, [applicants, selectedJobFilter, selectedStatusFilter]);

  const stats = useMemo(() => ({
    activeJobs: jobs.filter(j => j.is_active).length,
    totalApplicants: applicants.length,
    interviewsScheduled: applicants.filter(a => a.status === 'interview').length,
    hiredThisMonth: applicants.filter(a => {
      const appliedDate = new Date(a.applied_at);
      const now = new Date();
      return a.status === 'hired' && 
        appliedDate.getMonth() === now.getMonth() &&
        appliedDate.getFullYear() === now.getFullYear();
    }).length,
  }), [jobs, applicants]);

  return {
    company,
    jobs,
    applicants: filteredApplicants,
    allApplicants: applicants,
    stats,
    loading,
    selectedJobFilter,
    setSelectedJobFilter,
    selectedStatusFilter,
    setSelectedStatusFilter,
    createCompany,
    createJob,
    updateJobStatus,
    updateApplicantStatus,
    updateApplicantNotes,
    refetch: fetchCompanyData,
  };
}
