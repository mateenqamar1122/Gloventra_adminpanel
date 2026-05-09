import { Company, JobPosting, CompanyApplicant, CompanyStats } from '../types';

export const mockCompany: Company = {
  id: '1',
  name: 'TechCorp Solutions',
  logo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=200',
  industry: 'Technology',
  size: '50-200 employees',
  location: 'San Francisco, CA',
  website: 'https://techcorp.example.com',
  description: 'Leading technology solutions provider specializing in enterprise software.'
};

export const mockJobPostings: JobPosting[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    department: 'Engineering',
    location: 'San Francisco, CA (Hybrid)',
    type: 'full-time',
    salary: '$120,000 - $160,000',
    description: 'We are looking for an experienced Frontend Developer to join our team...',
    requirements: ['5+ years React experience', 'TypeScript proficiency', 'UI/UX skills'],
    status: 'active',
    applicantsCount: 24,
    postedAt: '2024-02-01'
  },
  {
    id: '2',
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    type: 'full-time',
    salary: '$100,000 - $140,000',
    description: 'Join our design team to create beautiful user experiences...',
    requirements: ['3+ years design experience', 'Figma expertise', 'Portfolio required'],
    status: 'active',
    applicantsCount: 18,
    postedAt: '2024-02-05'
  },
  {
    id: '3',
    title: 'Marketing Intern',
    department: 'Marketing',
    location: 'San Francisco, CA',
    type: 'internship',
    salary: '$25/hour',
    description: 'Great opportunity to learn marketing in a tech environment...',
    requirements: ['Currently enrolled in university', 'Strong communication skills'],
    status: 'active',
    applicantsCount: 42,
    postedAt: '2024-02-10'
  },
  {
    id: '4',
    title: 'Backend Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: '$130,000 - $170,000',
    description: 'Build scalable backend systems...',
    requirements: ['Node.js or Python', 'Database experience', 'API design'],
    status: 'paused',
    applicantsCount: 15,
    postedAt: '2024-01-20'
  }
];

export const mockApplicants: CompanyApplicant[] = [
  {
    id: '1',
    jobId: '1',
    jobTitle: 'Senior Frontend Developer',
    name: 'Alex Thompson',
    email: 'alex@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    resume: '/resumes/alex-resume.pdf',
    coverNote: 'Excited to join your team with my 6 years of React experience...',
    appliedAt: '2024-02-15',
    status: 'interview',
    rating: 4,
    notes: 'Strong portfolio, scheduled for technical interview'
  },
  {
    id: '2',
    jobId: '1',
    jobTitle: 'Senior Frontend Developer',
    name: 'Sarah Chen',
    email: 'sarah@email.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    resume: '/resumes/sarah-resume.pdf',
    coverNote: 'I have been working with React for 5 years and led multiple projects...',
    appliedAt: '2024-02-14',
    status: 'review',
    rating: 5,
    notes: 'Excellent background, needs technical screening'
  },
  {
    id: '3',
    jobId: '2',
    jobTitle: 'Product Designer',
    name: 'Marcus Johnson',
    email: 'marcus@email.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    resume: '/resumes/marcus-resume.pdf',
    coverNote: 'Passionate about creating user-centered designs...',
    appliedAt: '2024-02-12',
    status: 'new',
    rating: 0,
    notes: ''
  },
  {
    id: '4',
    jobId: '1',
    jobTitle: 'Senior Frontend Developer',
    name: 'Emily Rodriguez',
    email: 'emily@email.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    resume: '/resumes/emily-resume.pdf',
    coverNote: 'Looking to bring my frontend expertise to an innovative company...',
    appliedAt: '2024-02-10',
    status: 'offer',
    rating: 5,
    notes: 'Sent offer, waiting for response'
  },
  {
    id: '5',
    jobId: '3',
    jobTitle: 'Marketing Intern',
    name: 'Jordan Lee',
    email: 'jordan@email.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    resume: '/resumes/jordan-resume.pdf',
    coverNote: 'Currently studying marketing and eager to gain real-world experience...',
    appliedAt: '2024-02-18',
    status: 'rejected',
    rating: 2,
    notes: 'Does not meet requirements'
  }
];

export const mockCompanyStats: CompanyStats = {
  activeJobs: 3,
  totalApplicants: 99,
  interviewsScheduled: 8,
  hiredThisMonth: 2
};

export const departments = [
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'Product',
  'Operations',
  'HR',
  'Finance'
];

export const jobTypes: JobPosting['type'][] = ['full-time', 'part-time', 'contract', 'internship'];
