export interface Mentor {
  id: string;
  name: string;
  avatar: string;
  title: string;
  company: string;
  bio: string;
  skills: string[];
  hourlyRate: number;
  currency: string;
  rating: number;
  reviewCount: number;
  sessionsCompleted: number;
  availability: string[];
  languages: string[];
  timezone: string;
  responseTime: string;
}

export interface TimeSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

export interface BookingSession {
  id: string;
  mentorId: string;
  mentor: Mentor;
  date: string;
  startTime: string;
  endTime: string;
  topic: string;
  notes: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  createdAt: string;
}
