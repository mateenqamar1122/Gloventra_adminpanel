import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobsSupabase } from '../hooks/useJobsSupabase';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Briefcase, Bookmark, SlidersHorizontal, X, MapPin, Building2, DollarSign, Loader2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const JobBoard: React.FC = () => {
  const navigate = useNavigate();
  const {
    jobs,
    loading,
    filters,
    updateFilters,
    resetFilters,
    toggleBookmark,
    isBookmarked,
    bookmarkedCount,
  } = useJobsSupabase();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-primary/5 via-primary/5 to-background border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your Dream Job
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Discover thousands of job opportunities with leading companies
            </p>

            {/* Search Bar */}
            <div className="flex gap-2 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search jobs, companies, or skills..."
                  value={filters.search}
                  onChange={(e) => updateFilters({ search: e.target.value })}
                  className="pl-12 h-12 text-base"
                />
              </div>
              <Button size="lg" className="h-12 px-8">
                Search
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="flex items-center gap-2 text-sm">
                <Briefcase className="w-4 h-4 text-primary" />
                <span className="font-semibold">{jobs.length}</span>
                <span className="text-muted-foreground">Active Jobs</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Bookmark className="w-4 h-4 text-primary" />
                <span className="font-semibold">{bookmarkedCount}</span>
                <span className="text-muted-foreground">Bookmarked</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <main className="flex-1 min-w-0">

            {/* Active Filters Tags */}
            {(filters.experience.length > 0 ||
              filters.type.length > 0 ||
              filters.remote ||
              filters.location) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {filters.experience.map((exp) => (
                  <Badge key={exp} variant="secondary" className="gap-1">
                    {exp}
                    <button
                      onClick={() =>
                        updateFilters({
                          experience: filters.experience.filter((e) => e !== exp),
                        })
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {filters.type.map((type) => (
                  <Badge key={type} variant="secondary" className="gap-1">
                    {type}
                    <button
                      onClick={() =>
                        updateFilters({
                          type: filters.type.filter((t) => t !== type),
                        })
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {filters.remote && (
                  <Badge variant="secondary" className="gap-1">
                    Remote
                    <button onClick={() => updateFilters({ remote: null })}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {filters.location && (
                  <Badge variant="secondary" className="gap-1">
                    {filters.location}
                    <button onClick={() => updateFilters({ location: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                <Button variant="ghost" size="sm" onClick={resetFilters} className="h-6 text-xs">
                  Clear All
                </Button>
              </div>
            )}

            {/* Results Header */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-medium text-foreground">{jobs.length}</span> jobs
              </p>
            </div>

            {/* Job Cards */}
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <Card 
                    key={job.id} 
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => navigate(`/jobs/${job.id}`)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                            {job.company?.logo_url ? (
                              <img src={job.company.logo_url} alt={job.company.name} className="w-8 h-8 object-contain" />
                            ) : (
                              <Building2 className="w-6 h-6 text-muted-foreground" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{job.title}</h3>
                            <p className="text-muted-foreground">{job.company?.name}</p>
                            <div className="flex flex-wrap gap-2 mt-2 text-sm text-muted-foreground">
                              {job.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {job.location}
                                </span>
                              )}
                              {job.salary_min && job.salary_max && (
                                <span className="flex items-center gap-1">
                                  <DollarSign className="w-3 h-3" />
                                  ${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {job.job_type && <Badge variant="secondary">{job.job_type}</Badge>}
                              {job.is_remote && <Badge variant="outline">Remote</Badge>}
                              {job.experience_level && <Badge variant="outline">{job.experience_level}</Badge>}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(job.id);
                          }}
                        >
                          <Bookmark className={`w-5 h-5 ${isBookmarked(job.id) ? 'fill-primary text-primary' : ''}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-muted/30 rounded-lg">
                <Briefcase className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No jobs found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search terms
                </p>
                <Button variant="outline" onClick={resetFilters}>
                  Reset Filters
                </Button>
              </div>
            )}
          </main>
      </div>
    </div>
  );
};

export default JobBoard;
