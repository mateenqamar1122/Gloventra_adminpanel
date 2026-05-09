import { Badge, UserLevel, PointsActivity, LeaderboardEntry, GamificationStats } from '../types';

export const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'First Steps',
    description: 'Complete your profile',
    icon: '🎯',
    rarity: 'common',
    earnedAt: '2024-01-15',
    isEarned: true,
    requirement: 'Complete 100% of your profile'
  },
  {
    id: '2',
    name: 'Portfolio Pro',
    description: 'Upload 5 portfolio items',
    icon: '🖼️',
    rarity: 'common',
    earnedAt: '2024-01-20',
    isEarned: true,
    requirement: 'Add 5 projects to your portfolio'
  },
  {
    id: '3',
    name: 'Networking Star',
    description: 'Connect with 10 professionals',
    icon: '⭐',
    rarity: 'rare',
    earnedAt: '2024-02-01',
    isEarned: true,
    requirement: 'Make 10 professional connections'
  },
  {
    id: '4',
    name: 'Gig Master',
    description: 'Complete 25 gigs successfully',
    icon: '🏆',
    rarity: 'epic',
    isEarned: false,
    requirement: 'Complete 25 gigs with 5-star ratings'
  },
  {
    id: '5',
    name: 'Community Leader',
    description: 'Get 100 likes on your posts',
    icon: '👑',
    rarity: 'epic',
    earnedAt: '2024-02-15',
    isEarned: true,
    requirement: 'Receive 100 likes on community posts'
  },
  {
    id: '6',
    name: 'Legend',
    description: 'Reach Level 50',
    icon: '🌟',
    rarity: 'legendary',
    isEarned: false,
    requirement: 'Achieve Level 50 on the platform'
  },
  {
    id: '7',
    name: 'Quick Learner',
    description: 'Complete 3 courses',
    icon: '📚',
    rarity: 'common',
    earnedAt: '2024-01-25',
    isEarned: true,
    requirement: 'Finish 3 educational courses'
  },
  {
    id: '8',
    name: 'Mentor Heart',
    description: 'Help 5 mentees',
    icon: '💜',
    rarity: 'rare',
    isEarned: false,
    requirement: 'Complete 5 mentorship sessions'
  }
];

export const mockUserLevel: UserLevel = {
  level: 12,
  title: 'Rising Professional',
  currentXP: 2450,
  requiredXP: 3000,
  totalXP: 14450
};

export const mockPointsActivities: PointsActivity[] = [
  { id: '1', action: 'Completed a gig', points: 150, timestamp: '2024-02-20T10:30:00Z', type: 'earned' },
  { id: '2', action: 'Received 5-star review', points: 50, timestamp: '2024-02-20T09:15:00Z', type: 'earned' },
  { id: '3', action: 'Posted in community', points: 10, timestamp: '2024-02-19T16:45:00Z', type: 'earned' },
  { id: '4', action: 'Boosted profile', points: -100, timestamp: '2024-02-19T14:00:00Z', type: 'spent' },
  { id: '5', action: 'Daily login bonus', points: 5, timestamp: '2024-02-19T08:00:00Z', type: 'earned' },
  { id: '6', action: 'Completed course', points: 200, timestamp: '2024-02-18T20:30:00Z', type: 'earned' },
  { id: '7', action: 'Helped a mentee', points: 75, timestamp: '2024-02-18T15:00:00Z', type: 'earned' },
  { id: '8', action: 'Profile viewed 100 times', points: 25, timestamp: '2024-02-17T12:00:00Z', type: 'earned' }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: '1', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', level: 45, totalPoints: 45200, badges: 24 },
  { rank: 2, userId: '2', name: 'Marcus Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', level: 42, totalPoints: 42100, badges: 22 },
  { rank: 3, userId: '3', name: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', level: 38, totalPoints: 38500, badges: 19 },
  { rank: 4, userId: '4', name: 'Alex Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100', level: 35, totalPoints: 35800, badges: 17 },
  { rank: 5, userId: '5', name: 'Jordan Taylor', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100', level: 32, totalPoints: 32400, badges: 15 },
  { rank: 12, userId: 'current', name: 'You', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100', level: 12, totalPoints: 14450, badges: 5 }
];

export const mockStats: GamificationStats = {
  totalPoints: 14450,
  weeklyPoints: 515,
  monthlyRank: 12,
  streakDays: 7
};

export const levelTitles: Record<number, string> = {
  1: 'Newcomer',
  5: 'Apprentice',
  10: 'Rising Professional',
  20: 'Skilled Expert',
  30: 'Master',
  40: 'Grandmaster',
  50: 'Legend'
};
