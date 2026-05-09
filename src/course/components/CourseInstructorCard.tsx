import React from 'react';
import {
  Star,
  Users,
  Play,
  Award,
  ExternalLink,
  MessageCircle,
  BookOpen
} from 'lucide-react';
import { Instructor } from '../types/course';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface CourseInstructorCardProps {
  instructor: Instructor & {
    totalStudents?: number;
    totalCourses?: number;
    totalReviews?: number;
    expertise?: string[];
    experience?: string;
    education?: string[];
    achievements?: string[];
    socialLinks?: {
      website?: string;
      linkedin?: string;
      twitter?: string;
      youtube?: string;
    };
  };
  className?: string;
  showContactButton?: boolean;
}

export const CourseInstructorCard: React.FC<CourseInstructorCardProps> = ({
  instructor,
  className,
  showContactButton = true
}) => {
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

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Instructor</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Instructor Header */}
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={instructor.avatar} alt={instructor.name} />
            <AvatarFallback className="text-lg">
              {instructor.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg">{instructor.name}</h3>
              {instructor.experience && (
                <p className="text-sm text-muted-foreground">
                  {instructor.experience}
                </p>
              )}
            </div>

            {/* Instructor Rating */}
            {instructor.rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {renderStars(instructor.rating)}
                </div>
                <span className="text-sm font-medium">{instructor.rating}</span>
                <span className="text-sm text-muted-foreground">
                  Instructor Rating
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Instructor Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instructor.totalStudents && (
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div className="font-semibold">
                {instructor.totalStudents.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">Students</div>
            </div>
          )}

          {instructor.totalCourses && (
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div className="font-semibold">{instructor.totalCourses}</div>
              <div className="text-xs text-muted-foreground">Courses</div>
            </div>
          )}

          {instructor.totalReviews && (
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <div className="font-semibold">
                {instructor.totalReviews.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">Reviews</div>
            </div>
          )}

          {instructor.achievements && instructor.achievements.length > 0 && (
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div className="font-semibold">{instructor.achievements.length}</div>
              <div className="text-xs text-muted-foreground">Achievements</div>
            </div>
          )}
        </div>

        {/* Bio */}
        {instructor.bio && (
          <div className="space-y-2">
            <h4 className="font-medium">About</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {instructor.bio}
            </p>
          </div>
        )}

        {/* Expertise */}
        {instructor.expertise && instructor.expertise.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium">Expertise</h4>
            <div className="flex flex-wrap gap-2">
              {instructor.expertise.map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {instructor.education && instructor.education.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium">Education</h4>
            <ul className="space-y-1">
              {instructor.education.map((edu, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                  {edu}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Achievements */}
        {instructor.achievements && instructor.achievements.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium">Achievements</h4>
            <ul className="space-y-1">
              {instructor.achievements.map((achievement, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <Award className="h-3 w-3 mt-0.5 text-primary flex-shrink-0" />
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Social Links */}
        {instructor.socialLinks && (
          <div className="space-y-3">
            <Separator />
            <div className="flex flex-wrap gap-2">
              {instructor.socialLinks.website && (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => window.open(instructor.socialLinks?.website, '_blank')}
                >
                  <ExternalLink className="h-3 w-3" />
                  Website
                </Button>
              )}
              {instructor.socialLinks.linkedin && (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => window.open(instructor.socialLinks?.linkedin, '_blank')}
                >
                  <ExternalLink className="h-3 w-3" />
                  LinkedIn
                </Button>
              )}
              {instructor.socialLinks.youtube && (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => window.open(instructor.socialLinks?.youtube, '_blank')}
                >
                  <Play className="h-3 w-3" />
                  YouTube
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Contact Button */}
        {showContactButton && (
          <div className="pt-2">
            <Button className="w-full gap-2">
              <MessageCircle className="h-4 w-4" />
              Message Instructor
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
