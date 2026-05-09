import { useState } from 'react';
import { AnalyticsOverview, ChartDataPoint, ActivityEvent, PortfolioItem, SourceBreakdown } from '../types';
import {
  mockOverview,
  mockProfileViewsData,
  mockPortfolioClicksData,
  mockActivityTimeline,
  mockPortfolioItems,
  mockSourceBreakdown
} from '../data/mockAnalytics';

export type DateRange = '7d' | '14d' | '30d' | '90d';

export const useAnalytics = () => {
  const [overview] = useState<AnalyticsOverview>(mockOverview);
  const [profileViewsData] = useState<ChartDataPoint[]>(mockProfileViewsData);
  const [portfolioClicksData] = useState<ChartDataPoint[]>(mockPortfolioClicksData);
  const [activityTimeline] = useState<ActivityEvent[]>(mockActivityTimeline);
  const [portfolioItems] = useState<PortfolioItem[]>(mockPortfolioItems);
  const [sourceBreakdown] = useState<SourceBreakdown[]>(mockSourceBreakdown);
  const [dateRange, setDateRange] = useState<DateRange>('14d');

  return {
    overview,
    profileViewsData,
    portfolioClicksData,
    activityTimeline,
    portfolioItems,
    sourceBreakdown,
    dateRange,
    setDateRange
  };
};
