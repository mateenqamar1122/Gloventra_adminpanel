import { AnalyticsOverview, ChartDataPoint, ActivityEvent, PortfolioItem, SourceBreakdown } from '../types';

export const mockOverview: AnalyticsOverview = {
  profileViews: 1234,
  profileViewsChange: 12.5,
  portfolioClicks: 456,
  portfolioClicksChange: -3.2,
  messagesSent: 89,
  messagesChange: 8.1,
  connections: 234,
  connectionsChange: 15.3
};

export const mockProfileViewsData: ChartDataPoint[] = [
  { date: '2024-02-01', value: 45 },
  { date: '2024-02-02', value: 52 },
  { date: '2024-02-03', value: 38 },
  { date: '2024-02-04', value: 65 },
  { date: '2024-02-05', value: 48 },
  { date: '2024-02-06', value: 72 },
  { date: '2024-02-07', value: 85 },
  { date: '2024-02-08', value: 68 },
  { date: '2024-02-09', value: 42 },
  { date: '2024-02-10', value: 55 },
  { date: '2024-02-11', value: 78 },
  { date: '2024-02-12', value: 92 },
  { date: '2024-02-13', value: 65 },
  { date: '2024-02-14', value: 88 }
];

export const mockPortfolioClicksData: ChartDataPoint[] = [
  { date: '2024-02-01', value: 12 },
  { date: '2024-02-02', value: 18 },
  { date: '2024-02-03', value: 15 },
  { date: '2024-02-04', value: 22 },
  { date: '2024-02-05', value: 19 },
  { date: '2024-02-06', value: 28 },
  { date: '2024-02-07', value: 35 },
  { date: '2024-02-08', value: 25 },
  { date: '2024-02-09', value: 18 },
  { date: '2024-02-10', value: 21 },
  { date: '2024-02-11', value: 32 },
  { date: '2024-02-12', value: 38 },
  { date: '2024-02-13', value: 28 },
  { date: '2024-02-14', value: 42 }
];

export const mockActivityTimeline: ActivityEvent[] = [
  { id: '1', type: 'view', description: 'Profile viewed by a recruiter at Google', timestamp: '2024-02-20T14:30:00Z' },
  { id: '2', type: 'click', description: '"E-commerce Website" project was clicked', timestamp: '2024-02-20T12:15:00Z' },
  { id: '3', type: 'connection', description: 'New connection: Sarah Chen', timestamp: '2024-02-20T10:00:00Z' },
  { id: '4', type: 'message', description: 'Received a message from potential client', timestamp: '2024-02-19T18:45:00Z' },
  { id: '5', type: 'application', description: 'Your job application was viewed', timestamp: '2024-02-19T15:30:00Z' },
  { id: '6', type: 'review', description: 'Received a 5-star review on your gig', timestamp: '2024-02-19T11:00:00Z' },
  { id: '7', type: 'view', description: 'Profile viewed by a startup founder', timestamp: '2024-02-18T16:20:00Z' },
  { id: '8', type: 'click', description: '"Mobile App Design" project was clicked', timestamp: '2024-02-18T09:45:00Z' }
];

export const mockPortfolioItems: PortfolioItem[] = [
  { id: '1', title: 'E-commerce Website', clicks: 156, views: 423, thumbnail: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=300' },
  { id: '2', title: 'Mobile App Design', clicks: 128, views: 356, thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300' },
  { id: '3', title: 'Brand Identity', clicks: 94, views: 278, thumbnail: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=300' },
  { id: '4', title: 'Dashboard UI', clicks: 78, views: 234, thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300' }
];

export const mockSourceBreakdown: SourceBreakdown[] = [
  { source: 'Direct Search', percentage: 35, count: 432 },
  { source: 'Job Listings', percentage: 28, count: 345 },
  { source: 'Social Links', percentage: 22, count: 271 },
  { source: 'Referrals', percentage: 15, count: 185 }
];
