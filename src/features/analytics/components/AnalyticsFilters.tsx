import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw } from 'lucide-react';
import { AnalyticsFilters as FiltersType } from '../types';

interface AnalyticsFiltersProps {
  filters: FiltersType;
  onFiltersChange: (filters: FiltersType) => void;
}

export const AnalyticsFilters: React.FC<AnalyticsFiltersProps> = ({ filters, onFiltersChange }) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        value={filters.dateRange}
        onValueChange={(value: 'week' | 'month' | 'quarter' | 'year') =>
          onFiltersChange({ ...filters, dateRange: value })
        }
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Date Range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="week">Last Week</SelectItem>
          <SelectItem value="month">Last Month</SelectItem>
          <SelectItem value="quarter">Last Quarter</SelectItem>
          <SelectItem value="year">Last Year</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.currency}
        onValueChange={(value) => onFiltersChange({ ...filters, currency: value })}
      >
        <SelectTrigger className="w-[100px]">
          <SelectValue placeholder="Currency" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="USD">USD</SelectItem>
          <SelectItem value="EUR">EUR</SelectItem>
          <SelectItem value="GBP">GBP</SelectItem>
          <SelectItem value="CAD">CAD</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.project || 'all'}
        onValueChange={(value) => onFiltersChange({ ...filters, project: value === 'all' ? undefined : value })}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Project" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Projects</SelectItem>
          <SelectItem value="ecommerce">E-Commerce</SelectItem>
          <SelectItem value="courses">Courses</SelectItem>
          <SelectItem value="freelance">Freelance</SelectItem>
        </SelectContent>
      </Select>

      <div className="flex gap-2 ml-auto">
        <Button variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>
    </div>
  );
};
