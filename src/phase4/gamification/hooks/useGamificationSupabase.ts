import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface UserPointsFromDB {
  id: string;
  user_id: string;
  total_points: number | null;
  level: number | null;
  created_at: string;
  updated_at: string;
}

export interface PointsHistoryFromDB {
  id: string;
  user_id: string;
  action: string;
  points: number;
  description: string | null;
  created_at: string;
}

export interface UserBadgeFromDB {
  id: string;
  user_id: string;
  badge_name: string;
  badge_description: string | null;
  badge_icon: string | null;
  earned_at: string;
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

const levelTitles: Record<number, string> = {
  1: 'Newcomer',
  2: 'Explorer',
  3: 'Contributor',
  4: 'Achiever',
  5: 'Expert',
  6: 'Master',
  7: 'Legend',
  8: 'Champion',
  9: 'Elite',
  10: 'Grandmaster',
};

export function useGamificationSupabase() {
  const [userPoints, setUserPoints] = useState<UserPointsFromDB | null>(null);
  const [pointsHistory, setPointsHistory] = useState<PointsHistoryFromDB[]>([]);
  const [badges, setBadges] = useState<UserBadgeFromDB[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRarity, setSelectedRarity] = useState<string>('all');

  useEffect(() => {
    fetchGamificationData();
  }, []);

  const fetchGamificationData = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await Promise.all([
        fetchUserPoints(user.id),
        fetchPointsHistory(user.id),
        fetchBadges(user.id),
        fetchLeaderboard(),
      ]);
    } catch (error) {
      console.error('Failed to fetch gamification data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPoints = async (userId: string) => {
    const { data, error } = await supabase
      .from('user_points')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error('Failed to fetch user points:', error);
      return;
    }

    if (data) {
      setUserPoints(data as UserPointsFromDB);
    } else {
      // Create initial points record
      const { data: newPoints } = await supabase
        .from('user_points')
        .insert({ user_id: userId, total_points: 0, level: 1 })
        .select()
        .single();
      if (newPoints) setUserPoints(newPoints as UserPointsFromDB);
    }
  };

  const fetchPointsHistory = async (userId: string) => {
    const { data, error } = await supabase
      .from('points_history')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) {
      console.error('Failed to fetch points history:', error);
      return;
    }

    setPointsHistory((data as PointsHistoryFromDB[]) || []);
  };

  const fetchBadges = async (userId: string) => {
    const { data, error } = await supabase
      .from('user_badges')
      .select('*')
      .eq('user_id', userId)
      .order('earned_at', { ascending: false });

    if (error) {
      console.error('Failed to fetch badges:', error);
      return;
    }

    setBadges((data as UserBadgeFromDB[]) || []);
  };

  const fetchLeaderboard = async () => {
    const { data, error } = await supabase
      .from('user_points')
      .select(`
        *,
        profile:profiles!user_points_user_id_fkey(full_name, avatar_url)
      `)
      .order('total_points', { ascending: false })
      .limit(10);

    if (error) {
      // Fallback without join
      const { data: pointsOnly } = await supabase
        .from('user_points')
        .select('*')
        .order('total_points', { ascending: false })
        .limit(10);

      const entries: LeaderboardEntry[] = (pointsOnly || []).map((p, i) => ({
        rank: i + 1,
        userId: p.user_id,
        name: `User ${i + 1}`,
        avatar: '',
        level: p.level || 1,
        totalPoints: p.total_points || 0,
        badges: 0,
      }));
      setLeaderboard(entries);
      return;
    }

    const entries: LeaderboardEntry[] = (data || []).map((p: any, i: number) => ({
      rank: i + 1,
      userId: p.user_id,
      name: p.profile?.full_name || `User ${i + 1}`,
      avatar: p.profile?.avatar_url || '',
      level: p.level || 1,
      totalPoints: p.total_points || 0,
      badges: 0,
    }));
    setLeaderboard(entries);
  };

  const addPoints = async (action: string, points: number, description?: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Add to history
      await supabase
        .from('points_history')
        .insert({
          user_id: user.id,
          action,
          points,
          description,
        });

      // Update total points
      const newTotal = (userPoints?.total_points || 0) + points;
      const newLevel = Math.floor(newTotal / 1000) + 1;

      await supabase
        .from('user_points')
        .update({ total_points: newTotal, level: Math.min(newLevel, 10) })
        .eq('user_id', user.id);

      toast.success(`+${points} points!`);
      fetchGamificationData();
    } catch (error) {
      console.error('Failed to add points:', error);
    }
  };

  const userLevel = useMemo(() => {
    const level = userPoints?.level || 1;
    const totalPoints = userPoints?.total_points || 0;
    const currentLevelPoints = (level - 1) * 1000;
    const nextLevelPoints = level * 1000;
    const currentXP = totalPoints - currentLevelPoints;
    const requiredXP = 1000;

    return {
      level,
      title: levelTitles[level] || 'Newcomer',
      currentXP,
      requiredXP,
      totalXP: totalPoints,
    };
  }, [userPoints]);

  const progressPercentage = useMemo(() => 
    (userLevel.currentXP / userLevel.requiredXP) * 100, [userLevel]);

  const stats = useMemo(() => ({
    totalPoints: userPoints?.total_points || 0,
    weeklyPoints: pointsHistory
      .filter(p => {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return new Date(p.created_at) > weekAgo;
      })
      .reduce((sum, p) => sum + p.points, 0),
    monthlyRank: leaderboard.findIndex(e => e.userId === userPoints?.user_id) + 1 || 0,
    streakDays: 0, // Would need additional tracking
  }), [userPoints, pointsHistory, leaderboard]);

  const activities = useMemo(() => 
    pointsHistory.map(p => ({
      id: p.id,
      action: p.action,
      points: p.points,
      timestamp: p.created_at,
      type: p.points > 0 ? 'earn' as const : 'spend' as const,
    })), [pointsHistory]);

  return {
    userLevel,
    badges,
    activities,
    leaderboard,
    stats,
    progressPercentage,
    selectedRarity,
    setSelectedRarity,
    loading,
    addPoints,
    refetch: fetchGamificationData,
    filteredBadges: badges.map(b => ({
      id: b.id,
      name: b.badge_name,
      description: b.badge_description || '',
      icon: b.badge_icon || '🏆',
      rarity: 'common' as const,
      isEarned: true,
      earnedAt: b.earned_at,
      requirement: '',
    })),
  };
}
