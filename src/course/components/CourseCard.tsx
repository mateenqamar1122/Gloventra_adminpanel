import React from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Clock,
  Users,
  BookOpen,
  Play,
  CheckCircle
} from 'lucide-react';
import { Course, UserCourseStatus } from '../types/course';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  userStatus?: UserCourseStatus;
  className?: string;
  onEnroll?: (courseId: string) => void;
  onContinue?: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  userStatus,
  className,
  onEnroll,
  onContinue
}) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          "h-3 w-3",
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : i < rating
            ? "fill-yellow-400/50 text-yellow-400"
            : "text-gray-300"
        )}
      />
    ));
  };

  const getActionButton = () => {
    if (!userStatus || userStatus.status === 'not_enrolled') {
      return (
        <Button
          className="w-full"
          onClick={() => onEnroll?.(course.id)}
        >
          Enroll Free
        </Button>
      );
    }

    switch (userStatus.status) {
      case 'enrolled':
        return (
          <Button
            className="w-full"
            onClick={() => onContinue?.(course.id)}
          >
            <Play className="h-4 w-4 mr-2" />
            Start Course
          </Button>
        );

      case 'in_progress':
        return (
          <div className="space-y-2">
            <Button
              className="w-full"
              onClick={() => onContinue?.(course.id)}
            >
              <Play className="h-4 w-4 mr-2" />
              Continue Learning
            </Button>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{userStatus.progress}%</span>
              </div>
              <Progress value={userStatus.progress} className="h-1" />
            </div>
          </div>
        );

      case 'completed':
        return (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => onContinue?.(course.id)}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Review Course
          </Button>
        );

      default:
        return (
          <Button
            className="w-full"
            onClick={() => onEnroll?.(course.id)}
          >
            Enroll Now
          </Button>
        );
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <Card className={cn(
      "group overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in",
      className
    )}>
      <div className="relative">
        <Link to={`/courses/${course.id}`}>
          <div className="relative aspect-video overflow-hidden bg-muted">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />

            {/* Overlay badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {course.price === 0 && (
                <Badge className="bg-green-500 text-white text-xs font-bold">
                  FREE
                </Badge>
              )}
              {course.isBestseller && (
                <Badge className="bg-orange-500 text-white text-xs">
                  Bestseller
                </Badge>
              )}
              {course.isPopular && (
                <Badge className="bg-blue-500 text-white text-xs">
                  Popular
                </Badge>
              )}
            </div>

            {/* Level badge */}
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="text-xs">
                {course.level}
              </Badge>
            </div>

            {/* Play overlay on hover */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="bg-white/90 rounded-full p-3">
                <Play className="h-6 w-6 text-gray-900" />
              </div>
            </div>
          </div>
        </Link>

        {/* Status indicator for enrolled users */}
        {userStatus && userStatus.status !== 'not_enrolled' && (
          <div className="absolute -top-2 -right-2">
            <div className={cn(
              "w-4 h-4 rounded-full border-2 border-white",
              userStatus.status === 'completed' ? "bg-green-500" :
              userStatus.status === 'in_progress' ? "bg-blue-500" :
              "bg-gray-500"
            )} />
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Category */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
              {course.category}
            </Badge>
            <div className="flex items-center gap-1">
              {renderStars(course.rating.average)}
              <span className="text-xs text-muted-foreground ml-1">
                ({course.rating.count})
              </span>
            </div>
          </div>

          {/* Title */}
          <Link to={`/courses/${course.id}`}>
            <h3 className="font-semibold text-sm leading-tight hover:text-primary transition-colors line-clamp-2">
              {course.title}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-muted-foreground line-clamp-2">
            {course.shortDescription}
          </p>

          {/* Instructor */}
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={course.instructor.avatar} alt={course.instructor.name} />
              <AvatarFallback className="text-xs">
                {course.instructor.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">
              {course.instructor.name}
            </span>
          </div>

          {/* Course Stats */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {course.duration}
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              {course.totalLectures} lectures
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {course.totalStudents.toLocaleString()}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="w-full space-y-3">
          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={cn(
                "font-bold text-lg",
                course.price === 0 ? "text-green-600" : ""
              )}>
                {course.price === 0 ? 'FREE' : formatPrice(course.price)}
              </span>
              {course.originalPrice && course.originalPrice > course.price && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(course.originalPrice)}
                </span>
              )}
            </div>
            {course.originalPrice && course.price === 0 && (
              <Badge variant="destructive" className="text-xs">
                100% OFF
              </Badge>
            )}
          </div>

          {/* Action Button */}
          {getActionButton()}
        </div>
      </CardFooter>
    </Card>
  );
};
