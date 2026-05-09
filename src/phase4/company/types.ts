export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  description: string;
}

export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  salary: string;
  description: string;
  requirements: string[];
  status: 'active' | 'paused' | 'closed';
  applicantsCount: number;
  postedAt: string;
}

export interface CompanyApplicant {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  avatar: string;
  resume: string;
  coverNote: string;
  appliedAt: string;
  status: 'new' | 'review' | 'interview' | 'offer' | 'hired' | 'rejected';
  rating: number;
  notes: string;
}

export interface CompanyStats {
  activeJobs: number;
  totalApplicants: number;
  interviewsScheduled: number;
  hiredThisMonth: number;
}

export interface CreateJobFormData {
  title: string;
  department: string;
  location: string;
  type: JobPosting['type'];
  salaryMin: string;
  salaryMax: string;
  description: string;
  requirements: string[];
}
