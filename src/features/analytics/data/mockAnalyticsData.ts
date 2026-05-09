import { RevenueData, CostBreakdown, ShippingCostData, TransactionRate, WithdrawalDepositData } from '../types';

export const mockRevenueData: RevenueData[] = [
  { date: 'Jan', revenue: 45000, orders: 120 },
  { date: 'Feb', revenue: 52000, orders: 145 },
  { date: 'Mar', revenue: 48000, orders: 132 },
  { date: 'Apr', revenue: 61000, orders: 168 },
  { date: 'May', revenue: 55000, orders: 155 },
  { date: 'Jun', revenue: 67000, orders: 189 },
  { date: 'Jul', revenue: 72000, orders: 201 },
  { date: 'Aug', revenue: 69000, orders: 195 },
  { date: 'Sep', revenue: 78000, orders: 220 },
  { date: 'Oct', revenue: 82000, orders: 235 },
  { date: 'Nov', revenue: 91000, orders: 260 },
  { date: 'Dec', revenue: 105000, orders: 298 },
];

export const mockCostBreakdown: CostBreakdown[] = [
  { category: 'Shipping', amount: 28500, percentage: 35, color: 'hsl(var(--chart-1))' },
  { category: 'Payment Processing', amount: 16200, percentage: 20, color: 'hsl(var(--chart-2))' },
  { category: 'Operations', amount: 12150, percentage: 15, color: 'hsl(var(--chart-3))' },
  { category: 'Marketing', amount: 10125, percentage: 12.5, color: 'hsl(var(--chart-4))' },
  { category: 'Platform Fees', amount: 8100, percentage: 10, color: 'hsl(var(--chart-5))' },
  { category: 'Other', amount: 6075, percentage: 7.5, color: 'hsl(var(--muted))' },
];

export const mockShippingCostData: ShippingCostData[] = [
  { carrier: 'FedEx', cost: 12500, shipments: 450 },
  { carrier: 'DHL', cost: 8900, shipments: 280 },
  { carrier: 'UPS', cost: 7200, shipments: 320 },
  { carrier: 'USPS', cost: 4800, shipments: 580 },
  { carrier: 'Canada Post', cost: 2100, shipments: 95 },
  { carrier: 'Royal Mail', cost: 1800, shipments: 72 },
];

export const mockTransactionRates: TransactionRate[] = [
  { date: 'Mon', successRate: 97.2, totalTransactions: 145, failedTransactions: 4 },
  { date: 'Tue', successRate: 98.5, totalTransactions: 168, failedTransactions: 3 },
  { date: 'Wed', successRate: 96.8, totalTransactions: 156, failedTransactions: 5 },
  { date: 'Thu', successRate: 99.1, totalTransactions: 189, failedTransactions: 2 },
  { date: 'Fri', successRate: 98.2, totalTransactions: 201, failedTransactions: 4 },
  { date: 'Sat', successRate: 97.5, totalTransactions: 122, failedTransactions: 3 },
  { date: 'Sun', successRate: 98.9, totalTransactions: 98, failedTransactions: 1 },
];

export const mockWithdrawalDepositData: WithdrawalDepositData[] = [
  { month: 'Jan', withdrawals: 12000, deposits: 45000 },
  { month: 'Feb', withdrawals: 15000, deposits: 52000 },
  { month: 'Mar', withdrawals: 18000, deposits: 48000 },
  { month: 'Apr', withdrawals: 22000, deposits: 61000 },
  { month: 'May', withdrawals: 19000, deposits: 55000 },
  { month: 'Jun', withdrawals: 25000, deposits: 67000 },
];
