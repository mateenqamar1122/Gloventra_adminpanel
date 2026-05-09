import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { DollarSign, TrendingUp, Package, CreditCard } from 'lucide-react';
import { RevenueChart } from '../components/RevenueChart';
import { CostBreakdownChart } from '../components/CostBreakdownChart';
import { ShippingCostChart } from '../components/ShippingCostChart';
import { TransactionRateChart } from '../components/TransactionRateChart';
import { WithdrawalDepositChart } from '../components/WithdrawalDepositChart';
import { AnalyticsFilters } from '../components/AnalyticsFilters';
import { AnalyticsFilters as FiltersType } from '../types';
import {
  mockRevenueData,
  mockCostBreakdown,
  mockShippingCostData,
  mockTransactionRates,
  mockWithdrawalDepositData,
} from '../data/mockAnalyticsData';

const FinanceAnalyticsDashboard: React.FC = () => {
  const [filters, setFilters] = useState<FiltersType>({
    dateRange: 'year',
    currency: 'USD',
  });

  const stats = [
    {
      title: 'Total Revenue',
      value: '$825,000',
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Net Profit',
      value: '$412,500',
      change: '+8.2%',
      icon: TrendingUp,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Total Shipments',
      value: '1,797',
      change: '+15.3%',
      icon: Package,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Transactions',
      value: '1,079',
      change: '+5.8%',
      icon: CreditCard,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Finance & Logistics Analytics</h1>
          <p className="text-muted-foreground">
            Track revenue, costs, shipping, and transaction performance
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <AnalyticsFilters filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className={`text-sm mt-1 ${stat.color}`}>{stat.change} from last period</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <RevenueChart data={mockRevenueData} />
          <CostBreakdownChart data={mockCostBreakdown} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ShippingCostChart data={mockShippingCostData} />
          <TransactionRateChart data={mockTransactionRates} />
        </div>

        <div className="grid grid-cols-1 gap-6">
          <WithdrawalDepositChart data={mockWithdrawalDepositData} />
        </div>
      </div>
    </div>
  );
};

export default FinanceAnalyticsDashboard;
