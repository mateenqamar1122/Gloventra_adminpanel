import React, { useState } from 'react';
import {
  Star,
  ThumbsUp,
  ThumbsDown,
  Filter,
  ChevronDown,
  MoreHorizontal,
  Flag
} from 'lucide-react';
import { CourseReview } from '../types/courseDetails';
import type { CourseRating } from '../types/course';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface CourseReviewListProps {
  reviews: CourseReview[];
  rating: CourseRating;
  className?: string;
  showAll?: boolean;
}

export const CourseReviewList: React.FC<CourseReviewListProps> = ({
  reviews,
  rating,
  className,
  showAll = false
}) => {
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');
  const [visibleReviews, setVisibleReviews] = useState(showAll ? reviews.length : 5);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          "h-4 w-4",
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : i < rating
            ? "fill-yellow-400/50 text-yellow-400"
            : "text-gray-300"
        )}
      />
    ));
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  };

  const getRatingPercentage = (stars: number) => {
    return Math.round((rating.breakdown[stars as keyof typeof rating.breakdown] / rating.count) * 100);
  };

  const sortedAndFilteredReviews = reviews
    .filter(review => {
      if (filterBy === 'all') return true;
      return review.rating === parseInt(filterBy);
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'oldest':
          return a.createdAt.getTime() - b.createdAt.getTime();
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        case 'helpful':
          return b.helpfulCount - a.helpfulCount;
        default:
          return 0;
      }
    })
    .slice(0, visibleReviews);

  const handleHelpful = (reviewId: string, isHelpful: boolean) => {
    // Handle helpful vote
    console.log('Helpful vote:', reviewId, isHelpful);
  };

  const handleReport = (reviewId: string) => {
    // Handle report review
    console.log('Report review:', reviewId);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Student Reviews</CardTitle>

        {/* Rating Overview */}
        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Overall Rating */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="text-4xl font-bold">{rating.average}</div>
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  {renderStars(rating.average)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Course rating ({rating.count.toLocaleString()} reviews)
                </p>
              </div>
            </div>
          </div>

          {/* Rating Breakdown */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-2">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm">{stars}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                </div>
                <Progress
                  value={getRatingPercentage(stars)}
                  className="flex-1 h-2"
                />
                <span className="text-xs text-muted-foreground w-8">
                  {getRatingPercentage(stars)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Filters and Sorting */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={filterBy} onValueChange={setFilterBy}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stars</SelectItem>
                <SelectItem value="5">5 Stars</SelectItem>
                <SelectItem value="4">4 Stars</SelectItem>
                <SelectItem value="3">3 Stars</SelectItem>
                <SelectItem value="2">2 Stars</SelectItem>
                <SelectItem value="1">1 Star</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="highest">Highest Rated</SelectItem>
              <SelectItem value="lowest">Lowest Rated</SelectItem>
              <SelectItem value="helpful">Most Helpful</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {sortedAndFilteredReviews.map((review, index) => (
            <div key={review.id}>
              <div className="space-y-3">
                {/* Review Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={review.userAvatar} alt={review.userName} />
                      <AvatarFallback>
                        {review.userName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-sm">{review.userName}</h4>
                        {review.courseProgress === 100 && (
                          <Badge variant="secondary" className="text-xs">
                            Completed
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {renderStars(review.rating)}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(review.createdAt)}
                        </span>
                        {review.courseProgress && review.courseProgress < 100 && (
                          <span className="text-xs text-muted-foreground">
                            • {review.courseProgress}% complete
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleReport(review.id)}>
                        <Flag className="h-4 w-4 mr-2" />
                        Report Review
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Review Content */}
                <div className="space-y-2">
                  {review.title && (
                    <h5 className="font-medium text-sm">{review.title}</h5>
                  )}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {review.comment}
                  </p>
                </div>

                {/* Review Actions */}
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "h-8 gap-2",
                      review.isHelpful && "text-green-600"
                    )}
                    onClick={() => handleHelpful(review.id, true)}
                  >
                    <ThumbsUp className="h-3 w-3" />
                    <span className="text-xs">
                      Helpful ({review.helpfulCount})
                    </span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 gap-2"
                    onClick={() => handleHelpful(review.id, false)}
                  >
                    <ThumbsDown className="h-3 w-3" />
                    <span className="text-xs">Not helpful</span>
                  </Button>
                </div>
              </div>

              {index < sortedAndFilteredReviews.length - 1 && (
                <Separator className="mt-6" />
              )}
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleReviews < reviews.length && (
          <div className="text-center pt-4">
            <Button
              variant="outline"
              onClick={() => setVisibleReviews(prev => prev + 5)}
            >
              <ChevronDown className="h-4 w-4 mr-2" />
              Show More Reviews
            </Button>
          </div>
        )}

        {/* No Reviews Message */}
        {sortedAndFilteredReviews.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              No reviews match the selected filters.
            </p>
          </div>
        )}

        {/* Review Summary */}
        <div className="bg-muted/30 rounded-lg p-4 text-center">
          <p className="text-sm">
            <span className="font-medium">
              {((rating.breakdown[5] + rating.breakdown[4]) / rating.count * 100).toFixed(0)}%
            </span>
            {' '}of students recommend this course
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
