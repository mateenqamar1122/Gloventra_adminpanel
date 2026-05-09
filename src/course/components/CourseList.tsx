import React from 'react';
import {
  Grid,
  List,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import { Course, UserCourseStatus } from '../types/course';
import { CourseCard } from './CourseCard';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface CourseListProps {
  courses: Course[];
  userCourseStatuses: UserCourseStatus[];
  loading: boolean;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onEnroll: (courseId: string) => void;
  onContinue: (courseId: string) => void;
  className?: string;
  coursesPerPage?: number;
}

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'title', label: 'Title A-Z' }
];

export const CourseList: React.FC<CourseListProps> = ({
  courses,
  userCourseStatuses,
  loading,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  currentPage,
  totalPages,
  onPageChange,
  onEnroll,
  onContinue,
  className,
  coursesPerPage = 12
}) => {
  const getUserStatus = (courseId: string): UserCourseStatus | undefined => {
    return userCourseStatuses.find(status => status.courseId === courseId);
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const maxVisiblePages = 5;
    const halfVisible = Math.floor(maxVisiblePages / 2);

    let startPage = Math.max(1, currentPage - halfVisible);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    const pages = Array.from(
      { length: endPage - startPage + 1 },
      (_, i) => startPage + i
    );

    return (
      <Pagination className="mt-8">
        <PaginationContent>
          {/* First Page */}
          {startPage > 1 && (
            <>
              <PaginationItem>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(1)}
                  disabled={currentPage === 1}
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            </>
          )}

          {/* Previous */}
          <PaginationItem>
            <PaginationPrevious
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              className={cn(
                currentPage === 1 && "pointer-events-none opacity-50"
              )}
            />
          </PaginationItem>

          {/* Page Numbers */}
          {pages.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                onClick={() => onPageChange(page)}
                isActive={currentPage === page}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}

          {/* Next */}
          <PaginationItem>
            <PaginationNext
              onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
              className={cn(
                currentPage === totalPages && "pointer-events-none opacity-50"
              )}
            />
          </PaginationItem>

          {/* Last Page */}
          {endPage < totalPages && (
            <>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(totalPages)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </PaginationItem>
            </>
          )}
        </PaginationContent>
      </Pagination>
    );
  };

  const renderLoadingSkeleton = () => (
    <div className={cn(
      "grid gap-6",
      viewMode === 'grid'
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1"
    )}>
      {Array.from({ length: coursesPerPage }, (_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="aspect-video w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
    </div>
  );

  const renderEmptyState = () => (
    <div className="text-center py-12">
      <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
        <Grid className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">No courses found</h3>
      <p className="text-muted-foreground max-w-md mx-auto">
        We couldn't find any courses matching your criteria. Try adjusting your filters or search terms.
      </p>
    </div>
  );

  return (
    <div className={className}>
      {/* Header with view controls and sorting */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            {loading ? 'Loading...' : `${courses.length} course${courses.length !== 1 ? 's' : ''}`}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* View Mode Toggle */}
          <div className="flex items-center border rounded-lg">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('grid')}
              className="rounded-r-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('list')}
              className="rounded-l-none border-l"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Course Grid/List */}
      {loading ? (
        renderLoadingSkeleton()
      ) : courses.length === 0 ? (
        renderEmptyState()
      ) : (
        <div className={cn(
          "grid gap-6",
          viewMode === 'grid'
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 max-w-4xl"
        )}>
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              userStatus={getUserStatus(course.id)}
              onEnroll={onEnroll}
              onContinue={onContinue}
              className={cn(
                viewMode === 'list' && "md:flex md:flex-row md:h-48"
              )}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && courses.length > 0 && renderPagination()}

      {/* Results Summary */}
      {!loading && courses.length > 0 && (
        <div className="text-center text-sm text-muted-foreground mt-6">
          Showing {((currentPage - 1) * coursesPerPage) + 1} to{' '}
          {Math.min(currentPage * coursesPerPage, courses.length)} of{' '}
          {courses.length} courses
        </div>
      )}
    </div>
  );
};
