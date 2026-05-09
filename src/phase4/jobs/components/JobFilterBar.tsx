import React from 'react';
import { JobFilters } from '../types';
import { experienceLevels, jobTypes } from '../data/mockJobs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, X, Filter, MapPin } from 'lucide-react';

interface JobFilterBarProps {
  filters: JobFilters;
  onFilterChange: (filters: Partial<JobFilters>) => void;
  onReset: () => void;
  resultCount: number;
}

export const JobFilterBar: React.FC<JobFilterBarProps> = ({
  filters,
  onFilterChange,
  onReset,
  resultCount,
}) => {
  const formatSalary = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}k`;
    }
    return `$${value}`;
  };

  const hasActiveFilters =
    filters.search ||
    filters.experience.length > 0 ||
    filters.type.length > 0 ||
    filters.remote !== null ||
    filters.location ||
    filters.salaryMin > 0 ||
    filters.salaryMax < 500000;

  return (
    <Card className="sticky top-4">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Filter className="w-5 h-5" />
            Filters
          </CardTitle>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onReset} className="h-8 text-xs">
              <X className="w-3 h-3 mr-1" />
              Reset
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{resultCount} jobs found</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label>Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Job title, company, or skill"
              value={filters.search}
              onChange={(e) => onFilterChange({ search: e.target.value })}
              className="pl-9"
            />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label>Location</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="City or state"
              value={filters.location}
              onChange={(e) => onFilterChange({ location: e.target.value })}
              className="pl-9"
            />
          </div>
        </div>

        {/* Remote Only */}
        <div className="flex items-center justify-between">
          <Label htmlFor="remote-toggle">Remote Only</Label>
          <Switch
            id="remote-toggle"
            checked={filters.remote === true}
            onCheckedChange={(checked) =>
              onFilterChange({ remote: checked ? true : null })
            }
          />
        </div>

        {/* Salary Range */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Salary Range (Annual)</Label>
            <span className="text-sm text-muted-foreground">
              {formatSalary(filters.salaryMin)} - {formatSalary(filters.salaryMax)}
            </span>
          </div>
          <Slider
            value={[filters.salaryMin, filters.salaryMax]}
            min={0}
            max={500000}
            step={10000}
            onValueChange={([min, max]) =>
              onFilterChange({ salaryMin: min, salaryMax: max })
            }
            className="py-2"
          />
        </div>

        {/* Experience Level */}
        <div className="space-y-3">
          <Label>Experience Level</Label>
          <div className="space-y-2">
            {experienceLevels.map((level) => (
              <div key={level.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`exp-${level.value}`}
                  checked={filters.experience.includes(level.value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      onFilterChange({
                        experience: [...filters.experience, level.value],
                      });
                    } else {
                      onFilterChange({
                        experience: filters.experience.filter((e) => e !== level.value),
                      });
                    }
                  }}
                />
                <Label
                  htmlFor={`exp-${level.value}`}
                  className="text-sm font-normal cursor-pointer"
                >
                  {level.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Job Type */}
        <div className="space-y-3">
          <Label>Job Type</Label>
          <div className="space-y-2">
            {jobTypes.map((type) => (
              <div key={type.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type.value}`}
                  checked={filters.type.includes(type.value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      onFilterChange({
                        type: [...filters.type, type.value],
                      });
                    } else {
                      onFilterChange({
                        type: filters.type.filter((t) => t !== type.value),
                      });
                    }
                  }}
                />
                <Label
                  htmlFor={`type-${type.value}`}
                  className="text-sm font-normal cursor-pointer"
                >
                  {type.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
