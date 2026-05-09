import { useState, useMemo } from 'react';
import { Company, JobPosting, CompanyApplicant, CompanyStats, CreateJobFormData } from '../types';
import { mockCompany, mockJobPostings, mockApplicants, mockCompanyStats } from '../data/mockCompany';
import { toast } from 'sonner';

export const useCompany = () => {
  const [company] = useState<Company>(mockCompany);
  const [jobs, setJobs] = useState<JobPosting[]>(mockJobPostings);
  const [applicants, setApplicants] = useState<CompanyApplicant[]>(mockApplicants);
  const [stats] = useState<CompanyStats>(mockCompanyStats);
  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const matchesJob = selectedJobFilter === 'all' || applicant.jobId === selectedJobFilter;
      const matchesStatus = selectedStatusFilter === 'all' || applicant.status === selectedStatusFilter;
      return matchesJob && matchesStatus;
    });
  }, [applicants, selectedJobFilter, selectedStatusFilter]);

  const updateApplicantStatus = (applicantId: string, newStatus: CompanyApplicant['status']) => {
    setApplicants((prev) =>
      prev.map((a) =>
        a.id === applicantId ? { ...a, status: newStatus } : a
      )
    );
    toast.success(`Applicant status updated to ${newStatus}`);
  };

  const updateApplicantRating = (applicantId: string, rating: number) => {
    setApplicants((prev) =>
      prev.map((a) =>
        a.id === applicantId ? { ...a, rating } : a
      )
    );
  };

  const updateApplicantNotes = (applicantId: string, notes: string) => {
    setApplicants((prev) =>
      prev.map((a) =>
        a.id === applicantId ? { ...a, notes } : a
      )
    );
    toast.success('Notes saved');
  };

  const createJob = (formData: CreateJobFormData) => {
    const newJob: JobPosting = {
      id: Date.now().toString(),
      title: formData.title,
      department: formData.department,
      location: formData.location,
      type: formData.type,
      salary: `$${formData.salaryMin} - $${formData.salaryMax}`,
      description: formData.description,
      requirements: formData.requirements,
      status: 'active',
      applicantsCount: 0,
      postedAt: new Date().toISOString().split('T')[0]
    };
    setJobs((prev) => [newJob, ...prev]);
    toast.success('Job posted successfully!');
  };

  const updateJobStatus = (jobId: string, status: JobPosting['status']) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, status } : j
      )
    );
    toast.success(`Job status updated to ${status}`);
  };

  return {
    company,
    jobs,
    applicants: filteredApplicants,
    allApplicants: applicants,
    stats,
    selectedJobFilter,
    setSelectedJobFilter,
    selectedStatusFilter,
    setSelectedStatusFilter,
    updateApplicantStatus,
    updateApplicantRating,
    updateApplicantNotes,
    createJob,
    updateJobStatus
  };
};
