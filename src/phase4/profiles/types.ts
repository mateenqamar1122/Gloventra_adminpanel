// Profile System Types

export interface Skill {
  id: string;
  name: string;
  category?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  projectUrl?: string;
  tags?: string[];
}

export interface Review {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  website?: string;
  instagram?: string;
}

export interface ProfessionalProfile {
  id: string;
  userId: string;
  bannerUrl?: string;
  avatarUrl?: string;
  fullName: string;
  title?: string;
  bio?: string;
  location?: string;
  email: string;
  phone?: string;
  skills: Skill[];
  experiences: Experience[];
  certificates: Certificate[];
  portfolio: PortfolioItem[];
  reviews: Review[];
  socialLinks: SocialLinks;
  resumeUrl?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export const AVAILABLE_SKILLS: Skill[] = [
  { id: '1', name: 'JavaScript', category: 'Programming' },
  { id: '2', name: 'TypeScript', category: 'Programming' },
  { id: '3', name: 'React', category: 'Frontend' },
  { id: '4', name: 'Node.js', category: 'Backend' },
  { id: '5', name: 'Python', category: 'Programming' },
  { id: '6', name: 'SQL', category: 'Database' },
  { id: '7', name: 'AWS', category: 'Cloud' },
  { id: '8', name: 'Docker', category: 'DevOps' },
  { id: '9', name: 'GraphQL', category: 'API' },
  { id: '10', name: 'REST API', category: 'API' },
  { id: '11', name: 'UI/UX Design', category: 'Design' },
  { id: '12', name: 'Figma', category: 'Design' },
  { id: '13', name: 'Project Management', category: 'Management' },
  { id: '14', name: 'Agile/Scrum', category: 'Management' },
  { id: '15', name: 'Machine Learning', category: 'AI' },
  { id: '16', name: 'Data Analysis', category: 'Data' },
  { id: '17', name: 'Git', category: 'Tools' },
  { id: '18', name: 'CSS/Tailwind', category: 'Frontend' },
  { id: '19', name: 'MongoDB', category: 'Database' },
  { id: '20', name: 'PostgreSQL', category: 'Database' },
];
