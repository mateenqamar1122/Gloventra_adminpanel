export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  description: string;
  founded: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  salary: {
    min: number;
    max: number;
    currency: string;
    period: 'yearly' | 'monthly' | 'hourly';
  };
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';
  experience: 'entry' | 'mid' | 'senior' | 'lead' | 'executive';
  remote: boolean;
  tags: string[];
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  deadline: string;
  applicants: number;
}

export interface JobApplication {
  id: string;
  jobId: string;
  job: Job;
  appliedAt: string;
  status: 'submitted' | 'reviewing' | 'interview' | 'rejected' | 'hired';
  coverNote: string;
  resumeUrl: string;
  resumeName: string;
}

export interface SavedResume {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
  size: number;
  isDefault: boolean;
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
