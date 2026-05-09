export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earnedAt?: string;
  isEarned: boolean;
  requirement: string;
}

export interface UserLevel {
  level: number;
  title: string;
  currentXP: number;
  requiredXP: number;
  totalXP: number;
}

export interface PointsActivity {
  id: string;
  action: string;
  points: number;
  timestamp: string;
  type: 'earned' | 'spent';
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  level: number;
  totalPoints: number;
  badges: number;
}

export interface GamificationStats {
  totalPoints: number;
  weeklyPoints: number;
  monthlyRank: number;
  streakDays: number;
}
