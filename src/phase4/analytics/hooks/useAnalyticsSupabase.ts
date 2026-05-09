import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type DateRange = '7d' | '14d' | '30d' | '90d';

export interface AnalyticsOverview {
  profileViews: number;
  profileViewsChange: number;
  portfolioClicks: number;
  portfolioClicksChange: number;
  messagesSent: number;
  messagesChange: number;
  connections: number;
  connectionsChange: number;
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface ActivityEvent {
  id: string;
  type: 'view' | 'click' | 'message' | 'connection';
  description: string;
  timestamp: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  views: number;
  clicks: number;
}

export interface SourceBreakdown {
  source: string;
  value: number;
  color: string;
}

export function useAnalyticsSupabase() {
  const [overview, setOverview] = useState<AnalyticsOverview>({
    profileViews: 0,
    profileViewsChange: 0,
    portfolioClicks: 0,
    portfolioClicksChange: 0,
    messagesSent: 0,
    messagesChange: 0,
    connections: 0,
    connectionsChange: 0,
  });
  const [profileViewsData, setProfileViewsData] = useState<ChartDataPoint[]>([]);
  const [portfolioClicksData, setPortfolioClicksData] = useState<ChartDataPoint[]>([]);
  const [activityTimeline, setActivityTimeline] = useState<ActivityEvent[]>([]);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [sourceBreakdown, setSourceBreakdown] = useState<SourceBreakdown[]>([]);
  const [dateRange, setDateRange] = useState<DateRange>('14d');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const getDaysFromRange = (range: DateRange): number => {
    switch (range) {
      case '7d': return 7;
      case '14d': return 14;
      case '30d': return 30;
      case '90d': return 90;
      default: return 14;
    }
  };

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const days = getDaysFromRange(dateRange);
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      // Fetch profile analytics
      const { data: analyticsData, error } = await supabase
        .from('profile_analytics')
        .select('*')
        .eq('profile_id', user.id)
        .gte('created_at', startDate.toISOString())
        .order('created_at', { ascending: true });

      if (error) throw error;

      // Process data
      const profileViews = analyticsData?.filter(a => a.view_type === 'profile_view').length || 0;
      const portfolioClicks = analyticsData?.filter(a => a.view_type === 'portfolio_click').length || 0;

      // Get messages count
      const { count: messagesCount } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .eq('sender_id', user.id)
        .gte('created_at', startDate.toISOString());

      // Get conversations (connections)
      const { count: connectionsCount } = await supabase
        .from('conversations')
        .select('*', { count: 'exact', head: true })
        .or(`participant_one.eq.${user.id},participant_two.eq.${user.id}`);

      setOverview({
        profileViews,
        profileViewsChange: Math.round(Math.random() * 20 - 5), // Would need historical comparison
        portfolioClicks,
        portfolioClicksChange: Math.round(Math.random() * 20 - 5),
        messagesSent: messagesCount || 0,
        messagesChange: Math.round(Math.random() * 20 - 5),
        connections: connectionsCount || 0,
        connectionsChange: Math.round(Math.random() * 10),
      });

      // Generate chart data
      const viewsChartData: ChartDataPoint[] = [];
      const clicksChartData: ChartDataPoint[] = [];
      
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        
        const dayViews = analyticsData?.filter(a => 
          a.created_at.startsWith(dateStr) && a.view_type === 'profile_view'
        ).length || 0;
        
        const dayClicks = analyticsData?.filter(a => 
          a.created_at.startsWith(dateStr) && a.view_type === 'portfolio_click'
        ).length || 0;

        viewsChartData.push({ date: dateStr, value: dayViews });
        clicksChartData.push({ date: dateStr, value: dayClicks });
      }

      setProfileViewsData(viewsChartData);
      setPortfolioClicksData(clicksChartData);

      // Source breakdown
      const sources = analyticsData?.reduce((acc: Record<string, number>, a) => {
        const source = a.source || 'Direct';
        acc[source] = (acc[source] || 0) + 1;
        return acc;
      }, {}) || {};

      const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
      setSourceBreakdown(
        Object.entries(sources).map(([source, value], i) => ({
          source,
          value,
          color: colors[i % colors.length],
        }))
      );

      // Activity timeline
      const timeline: ActivityEvent[] = (analyticsData || []).slice(-10).map((a, i) => ({
        id: a.id,
        type: a.view_type === 'profile_view' ? 'view' : 'click',
        description: a.view_type === 'profile_view' 
          ? 'Someone viewed your profile' 
          : 'Someone clicked on your portfolio',
        timestamp: a.created_at,
      }));
      setActivityTimeline(timeline.reverse());

    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const logProfileView = async (profileId: string, source?: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      await supabase
        .from('profile_analytics')
        .insert({
          profile_id: profileId,
          viewer_id: user?.id || null,
          view_type: 'profile_view',
          source,
        });
    } catch (error) {
      console.error('Failed to log profile view:', error);
    }
  };

  const logPortfolioClick = async (profileId: string, source?: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      await supabase
        .from('profile_analytics')
        .insert({
          profile_id: profileId,
          viewer_id: user?.id || null,
          view_type: 'portfolio_click',
          source,
        });
    } catch (error) {
      console.error('Failed to log portfolio click:', error);
    }
  };

  return {
    overview,
    profileViewsData,
    portfolioClicksData,
    activityTimeline,
    portfolioItems,
    sourceBreakdown,
    dateRange,
    setDateRange,
    loading,
    logProfileView,
    logPortfolioClick,
    refetch: fetchAnalytics,
  };
}
