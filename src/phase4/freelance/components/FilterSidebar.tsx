import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { GigFilters } from '../types';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FilterSidebarProps {
  filters: GigFilters;
  categories: string[];
  onFilterChange: <K extends keyof GigFilters>(key: K, value: GigFilters[K]) => void;
  onReset: () => void;
  onClose?: () => void;
  isMobile?: boolean;
}

const deliveryOptions = [
  { value: '1', label: 'Express 24H' },
  { value: '3', label: 'Up to 3 days' },
  { value: '7', label: 'Up to 7 days' },
  { value: '', label: 'Any time' },
];

const ratingOptions = [
  { value: '4.5', label: '4.5 & up' },
  { value: '4', label: '4.0 & up' },
  { value: '3.5', label: '3.5 & up' },
  { value: '0', label: 'Any rating' },
];

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  categories,
  onFilterChange,
  onReset,
  onClose,
  isMobile = false,
}) => {
  return (
    <div className="space-y-6">
      {isMobile && (
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <h3 className="font-semibold text-lg">Filters</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}

      {/* Category Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Category</Label>
        <Select
          value={filters.category}
          onValueChange={(value) => onFilterChange('category', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-4">
        <Label className="text-sm font-semibold">Budget</Label>
        <div className="px-2">
          <Slider
            value={[filters.minPrice, filters.maxPrice]}
            min={0}
            max={1000}
            step={10}
            onValueChange={([min, max]) => {
              onFilterChange('minPrice', min);
              onFilterChange('maxPrice', max);
            }}
          />
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>${filters.minPrice}</span>
          <span>${filters.maxPrice}+</span>
        </div>
      </div>

      <Separator />

      {/* Delivery Time */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Delivery Time</Label>
        <RadioGroup
          value={filters.deliveryTime?.toString() || ''}
          onValueChange={(value) => 
            onFilterChange('deliveryTime', value ? parseInt(value) : null)
          }
        >
          {deliveryOptions.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`delivery-${option.value}`} />
              <Label 
                htmlFor={`delivery-${option.value}`} 
                className="text-sm font-normal cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Separator />

      {/* Rating Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Seller Rating</Label>
        <RadioGroup
          value={filters.minRating.toString()}
          onValueChange={(value) => onFilterChange('minRating', parseFloat(value))}
        >
          {ratingOptions.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`rating-${option.value}`} />
              <Label 
                htmlFor={`rating-${option.value}`} 
                className="text-sm font-normal cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Separator />

      {/* Reset Button */}
      <Button
        variant="outline"
        className="w-full"
        onClick={onReset}
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset Filters
      </Button>
    </div>
  );
};

export default FilterSidebar;
