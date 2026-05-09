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
  label?: string;
}

export interface ActivityEvent {
  id: string;
  type: 'view' | 'click' | 'message' | 'connection' | 'application' | 'review';
  description: string;
  timestamp: string;
  metadata?: Record<string, string>;
}

export interface PortfolioItem {
  id: string;
  title: string;
  clicks: number;
  views: number;
  thumbnail: string;
}

export interface SourceBreakdown {
  source: string;
  percentage: number;
  count: number;
}
