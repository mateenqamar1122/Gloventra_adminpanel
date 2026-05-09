import { Post, CommunityEvent, GroupRule, Author } from '../types';

const authors: Author[] = [
  { id: '1', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', role: 'Admin' },
  { id: '2', name: 'Marcus Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
  { id: '3', name: 'Elena Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', role: 'Moderator' },
  { id: '4', name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
  { id: '5', name: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' },
];

export const mockPosts: Post[] = [
  {
    id: '1',
    author: authors[0],
    content: 'Just launched my new portfolio website! Would love to get feedback from the community. Link in bio 🚀',
    images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800'],
    likes: 42,
    comments: [
      { id: '1', author: authors[1], content: 'Looks amazing! Love the clean design.', createdAt: '2024-01-20T11:00:00Z', likes: 5 },
      { id: '2', author: authors[2], content: 'Great work! The animations are so smooth.', createdAt: '2024-01-20T11:30:00Z', likes: 3 },
    ],
    isLiked: false,
    createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: '2',
    author: authors[3],
    content: 'Pro tip: When preparing for system design interviews, always start with clarifying requirements. Here\'s my framework:\n\n1. Functional requirements\n2. Non-functional requirements\n3. Capacity estimation\n4. API design\n5. Data model\n6. High-level design\n7. Deep dive\n\nSaved this approach helped me land offers at 3 FAANG companies!',
    images: [],
    likes: 156,
    comments: [
      { id: '3', author: authors[4], content: 'This is gold! Thanks for sharing.', createdAt: '2024-01-19T15:00:00Z', likes: 12 },
    ],
    isLiked: true,
    createdAt: '2024-01-19T14:00:00Z',
  },
  {
    id: '3',
    author: authors[2],
    content: 'Excited to announce our upcoming community workshop on "Building Design Systems from Scratch"! Register now - spots are limited.',
    images: ['https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800'],
    likes: 89,
    comments: [],
    isLiked: false,
    createdAt: '2024-01-18T09:00:00Z',
  },
  {
    id: '4',
    author: authors[1],
    content: 'What\'s everyone working on this weekend? I\'m building a React Native app for tracking habits. Would love to connect with others building mobile apps! 📱',
    images: [],
    likes: 34,
    comments: [
      { id: '4', author: authors[0], content: 'That sounds cool! I\'m working on a CLI tool in Rust.', createdAt: '2024-01-17T20:00:00Z', likes: 2 },
      { id: '5', author: authors[3], content: 'Mobile dev here! Happy to help if you need it.', createdAt: '2024-01-17T20:30:00Z', likes: 4 },
    ],
    isLiked: false,
    createdAt: '2024-01-17T18:00:00Z',
  },
];

export const mockEvents: CommunityEvent[] = [
  { id: '1', title: 'System Design Workshop', date: '2024-02-05', time: '2:00 PM PST', attendees: 234, type: 'workshop' },
  { id: '2', title: 'AMA with Tech Lead', date: '2024-02-08', time: '11:00 AM PST', attendees: 156, type: 'ama' },
  { id: '3', title: 'Monthly Virtual Meetup', date: '2024-02-15', time: '6:00 PM PST', attendees: 89, type: 'meetup' },
  { id: '4', title: 'Career Growth Webinar', date: '2024-02-20', time: '10:00 AM PST', attendees: 312, type: 'webinar' },
];

export const mockRules: GroupRule[] = [
  { id: '1', title: 'Be Respectful', description: 'Treat all members with respect. No harassment, hate speech, or personal attacks.' },
  { id: '2', title: 'Stay On Topic', description: 'Keep discussions relevant to professional development and career growth.' },
  { id: '3', title: 'No Spam', description: 'Self-promotion is allowed in designated threads only. No repetitive posts.' },
  { id: '4', title: 'Protect Privacy', description: 'Don\'t share personal information about others without consent.' },
  { id: '5', title: 'Give Credit', description: 'Always credit original creators when sharing content.' },
];
