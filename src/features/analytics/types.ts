export interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
}

export interface CostBreakdown {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface ShippingCostData {
  carrier: string;
  cost: number;
  shipments: number;
}

export interface TransactionRate {
  date: string;
  successRate: number;
  totalTransactions: number;
  failedTransactions: number;
}

export interface WithdrawalDepositData {
  month: string;
  withdrawals: number;
  deposits: number;
}

export interface AnalyticsFilters {
  dateRange: 'week' | 'month' | 'quarter' | 'year';
  currency: string;
  project?: string;
}
