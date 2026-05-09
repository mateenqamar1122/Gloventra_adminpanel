import { ChatUser, Message, Conversation } from '../types';

export const currentUser: ChatUser = {
  id: 'current-user',
  name: 'You',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
  isOnline: true,
};

export const mockUsers: ChatUser[] = [
  { id: '1', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', isOnline: true },
  { id: '2', name: 'Marcus Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', isOnline: false, lastSeen: '2 hours ago' },
  { id: '3', name: 'Elena Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', isOnline: true },
  { id: '4', name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100', isOnline: false, lastSeen: '1 day ago' },
  { id: '5', name: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', isOnline: true },
];

export const mockConversations: Conversation[] = [
  {
    id: '1',
    participant: mockUsers[0],
    lastMessage: {
      id: 'm1',
      senderId: '1',
      content: 'Thanks for the feedback on my portfolio!',
      timestamp: '2024-01-20T10:30:00Z',
      isRead: false,
    },
    unreadCount: 2,
  },
  {
    id: '2',
    participant: mockUsers[1],
    lastMessage: {
      id: 'm2',
      senderId: 'current-user',
      content: 'Looking forward to our mentoring session!',
      timestamp: '2024-01-20T09:15:00Z',
      isRead: true,
    },
    unreadCount: 0,
  },
  {
    id: '3',
    participant: mockUsers[2],
    lastMessage: {
      id: 'm3',
      senderId: '3',
      content: 'The design files are ready for review 🎨',
      timestamp: '2024-01-19T16:45:00Z',
      isRead: true,
    },
    unreadCount: 0,
  },
  {
    id: '4',
    participant: mockUsers[3],
    lastMessage: {
      id: 'm4',
      senderId: '4',
      content: 'Can we reschedule our call to next week?',
      timestamp: '2024-01-19T14:20:00Z',
      isRead: false,
    },
    unreadCount: 1,
  },
  {
    id: '5',
    participant: mockUsers[4],
    lastMessage: {
      id: 'm5',
      senderId: 'current-user',
      content: 'Great working with you on the project!',
      timestamp: '2024-01-18T11:00:00Z',
      isRead: true,
    },
    unreadCount: 0,
  },
];

export const mockMessages: Record<string, Message[]> = {
  '1': [
    { id: 'm1-1', senderId: '1', content: 'Hey! I just saw your portfolio website.', timestamp: '2024-01-20T10:00:00Z', isRead: true },
    { id: 'm1-2', senderId: '1', content: 'The animations are really smooth!', timestamp: '2024-01-20T10:01:00Z', isRead: true },
    { id: 'm1-3', senderId: 'current-user', content: 'Thank you so much! I spent a lot of time on those.', timestamp: '2024-01-20T10:15:00Z', isRead: true },
    { id: 'm1-4', senderId: 'current-user', content: 'Would love to hear any suggestions for improvement.', timestamp: '2024-01-20T10:16:00Z', isRead: true },
    { id: 'm1-5', senderId: '1', content: 'Maybe add some case studies? Would help showcase your process.', timestamp: '2024-01-20T10:25:00Z', isRead: true },
    { id: 'm1-6', senderId: '1', content: 'Thanks for the feedback on my portfolio!', timestamp: '2024-01-20T10:30:00Z', isRead: false },
  ],
  '2': [
    { id: 'm2-1', senderId: 'current-user', content: 'Hi Marcus! I booked a session for next week.', timestamp: '2024-01-20T08:00:00Z', isRead: true },
    { id: 'm2-2', senderId: '2', content: 'Great! What topics would you like to cover?', timestamp: '2024-01-20T08:30:00Z', isRead: true },
    { id: 'm2-3', senderId: 'current-user', content: 'System design and career growth.', timestamp: '2024-01-20T09:00:00Z', isRead: true },
    { id: 'm2-4', senderId: 'current-user', content: 'Looking forward to our mentoring session!', timestamp: '2024-01-20T09:15:00Z', isRead: true },
  ],
  '3': [
    { id: 'm3-1', senderId: 'current-user', content: 'Hey Elena, how are the designs coming along?', timestamp: '2024-01-19T14:00:00Z', isRead: true },
    { id: 'm3-2', senderId: '3', content: 'Almost done! Just finishing up the mobile views.', timestamp: '2024-01-19T15:30:00Z', isRead: true },
    { id: 'm3-3', senderId: '3', content: 'The design files are ready for review 🎨', timestamp: '2024-01-19T16:45:00Z', isRead: true },
  ],
};
