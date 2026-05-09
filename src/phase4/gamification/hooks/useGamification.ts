import { useState, useMemo } from 'react';
import { Badge, UserLevel, PointsActivity, LeaderboardEntry, GamificationStats } from '../types';
import { mockBadges, mockUserLevel, mockPointsActivities, mockLeaderboard, mockStats } from '../data/mockGamification';

export const useGamification = () => {
  const [badges] = useState<Badge[]>(mockBadges);
  const [userLevel] = useState<UserLevel>(mockUserLevel);
  const [activities] = useState<PointsActivity[]>(mockPointsActivities);
  const [leaderboard] = useState<LeaderboardEntry[]>(mockLeaderboard);
  const [stats] = useState<GamificationStats>(mockStats);
  const [selectedRarity, setSelectedRarity] = useState<string>('all');

  const earnedBadges = useMemo(() => 
    badges.filter(b => b.isEarned), [badges]);

  const unearnedBadges = useMemo(() => 
    badges.filter(b => !b.isEarned), [badges]);

  const filteredBadges = useMemo(() => {
    if (selectedRarity === 'all') return badges;
    return badges.filter(b => b.rarity === selectedRarity);
  }, [badges, selectedRarity]);

  const progressPercentage = useMemo(() => 
    (userLevel.currentXP / userLevel.requiredXP) * 100, [userLevel]);

  const recentActivities = useMemo(() => 
    activities.slice(0, 5), [activities]);

  return {
    badges,
    userLevel,
    activities,
    leaderboard,
    stats,
    earnedBadges,
    unearnedBadges,
    filteredBadges,
    progressPercentage,
    recentActivities,
    selectedRarity,
    setSelectedRarity
  };
};
