import React, { useState } from 'react';
import {
  Filter,
  X,
  Star,
  Clock,
  DollarSign,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { CourseFilters as FiltersType } from '../types/course';
import {
  courseCategories,
  courseLevels,
  priceRanges
} from '../data/mockCourses';

interface CourseFiltersProps {
  filters: Partial<FiltersType>;
  onFiltersChange: (filters: Partial<FiltersType>) => void;
  totalCourses: number;
  filteredCount: number;
  onReset: () => void;
  className?: string;
}

export const CourseFilters: React.FC<CourseFiltersProps> = ({
  filters,
  onFiltersChange,
  totalCourses,
  filteredCount,
  onReset,
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    level: true,
    price: true,
    rating: true,
    duration: false
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateFilter = (key: keyof FiltersType, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category && filters.category !== 'All Categories') count++;
    if (filters.level && filters.level !== 'All Levels') count++;
    if (filters.priceRange && (filters.priceRange.min > 0 || filters.priceRange.max < Infinity)) count++;
    if (filters.rating && filters.rating > 0) count++;
    if (filters.duration) count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  // Mobile filter toggle
  const MobileFilterToggle = () => (
    <div className="lg:hidden mb-4">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between"
      >
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="ml-1">
              {activeFiltersCount}
            </Badge>
          )}
        </div>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>
    </div>
  );

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          <h3 className="font-semibold">Filters</h3>
          {activeFiltersCount > 0 && (
            <Badge variant="secondary">
              {activeFiltersCount}
            </Badge>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-xs"
          >
            <X className="h-3 w-3 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        Showing {filteredCount} of {totalCourses} courses
      </div>

      {/* Category Filter */}
      <Collapsible
        open={expandedSections.category}
        onOpenChange={() => toggleSection('category')}
      >
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-between p-0 h-auto">
            <span className="font-medium">Category</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.category ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 mt-2">
          {courseCategories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={filters.category === category}
                onCheckedChange={(checked) => {
                  updateFilter('category', checked ? category : '');
                }}
              />
              <Label
                htmlFor={`category-${category}`}
                className="text-sm cursor-pointer flex-1"
              >
                {category}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Level Filter */}
      <Collapsible
        open={expandedSections.level}
        onOpenChange={() => toggleSection('level')}
      >
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-between p-0 h-auto">
            <span className="font-medium">Level</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.level ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 mt-2">
          {courseLevels.map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={`level-${level}`}
                checked={filters.level === level}
                onCheckedChange={(checked) => {
                  updateFilter('level', checked ? level : '');
                }}
              />
              <Label
                htmlFor={`level-${level}`}
                className="text-sm cursor-pointer flex-1"
              >
                {level}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Price Filter */}
      <Collapsible
        open={expandedSections.price}
        onOpenChange={() => toggleSection('price')}
      >
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-between p-0 h-auto">
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              <span className="font-medium">Price</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 mt-2">
          {priceRanges.map((range, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Checkbox
                id={`price-${index}`}
                checked={
                  filters.priceRange?.min === range.min &&
                  filters.priceRange?.max === range.max
                }
                onCheckedChange={(checked) => {
                  updateFilter('priceRange', checked ? range : { min: 0, max: Infinity });
                }}
              />
              <Label
                htmlFor={`price-${index}`}
                className="text-sm cursor-pointer flex-1"
              >
                {range.label}
              </Label>
            </div>
          ))}

          {/* Custom Price Range */}
          <div className="space-y-2 pt-2 border-t">
            <Label className="text-sm font-medium">Custom Range</Label>
            <div className="px-2">
              <Slider
                value={[filters.priceRange?.min || 0, filters.priceRange?.max || 500]}
                min={0}
                max={500}
                step={10}
                onValueChange={(value) => {
                  updateFilter('priceRange', { min: value[0], max: value[1] });
                }}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>${filters.priceRange?.min || 0}</span>
                <span>${filters.priceRange?.max === Infinity ? '500+' : filters.priceRange?.max || 500}</span>
              </div>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Rating Filter */}
      <Collapsible
        open={expandedSections.rating}
        onOpenChange={() => toggleSection('rating')}
      >
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-between p-0 h-auto">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4" />
              <span className="font-medium">Rating</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.rating ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 mt-2">
          {[4.5, 4.0, 3.5, 3.0].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <Checkbox
                id={`rating-${rating}`}
                checked={filters.rating === rating}
                onCheckedChange={(checked) => {
                  updateFilter('rating', checked ? rating : 0);
                }}
              />
              <Label
                htmlFor={`rating-${rating}`}
                className="text-sm cursor-pointer flex-1 flex items-center gap-1"
              >
                <div className="flex items-center">
                  {renderStars(rating)}
                </div>
                <span className="ml-1">{rating} & up</span>
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Duration Filter */}
      <Collapsible
        open={expandedSections.duration}
        onOpenChange={() => toggleSection('duration')}
      >
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-between p-0 h-auto">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span className="font-medium">Duration</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.duration ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 mt-2">
          {[
            'Under 5 hours',
            '5-10 hours',
            '10-20 hours',
            '20+ hours'
          ].map((duration) => (
            <div key={duration} className="flex items-center space-x-2">
              <Checkbox
                id={`duration-${duration}`}
                checked={filters.duration === duration}
                onCheckedChange={(checked) => {
                  updateFilter('duration', checked ? duration : '');
                }}
              />
              <Label
                htmlFor={`duration-${duration}`}
                className="text-sm cursor-pointer flex-1"
              >
                {duration}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );

  return (
    <>
      <MobileFilterToggle />

      {/* Desktop Filters */}
      <Card className={`hidden lg:block ${className}`}>
        <CardContent className="p-6">
          <FilterContent />
        </CardContent>
      </Card>

      {/* Mobile Filters */}
      {isOpen && (
        <Card className="lg:hidden mb-6">
          <CardContent className="p-4">
            <FilterContent />
          </CardContent>
        </Card>
      )}
    </>
  );
};
