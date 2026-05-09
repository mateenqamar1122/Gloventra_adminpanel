export interface Author {
  id: string;
  name: string;
  avatar: string;
  role?: string;
}

export interface Post {
  id: string;
  author: Author;
  content: string;
  images: string[];
  video?: string;
  likes: number;
  comments: Comment[];
  isLiked: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  author: Author;
  content: string;
  createdAt: string;
  likes: number;
}

export interface CommunityEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  attendees: number;
  type: 'webinar' | 'meetup' | 'workshop' | 'ama';
}

export interface GroupRule {
  id: string;
  title: string;
  description: string;
}
