import React from 'react';
import {
  Clock,
  BookOpen,
  Users,
  Award,
  CheckCircle,
  Target,
  Star,
  Globe,
  Calendar
} from 'lucide-react';
import { CourseDetails } from '../types/courseDetails';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface CourseOverviewProps {
  course: CourseDetails;
  className?: string;
}

export const CourseOverview: React.FC<CourseOverviewProps> = ({
  course,
  className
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

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Course Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline">{course.category}</Badge>
          <Badge variant="secondary">{course.level}</Badge>
          {course.isBestseller && (
            <Badge className="bg-orange-500 text-white">Bestseller</Badge>
          )}
          {course.isPopular && (
            <Badge className="bg-blue-500 text-white">Popular</Badge>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold leading-tight">
          {course.title}
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed">
          {course.description}
        </p>

        {/* Course Meta Info */}
        <div className="flex items-center gap-6 flex-wrap text-sm">
          <div className="flex items-center gap-1">
            {renderStars(course.rating.average)}
            <span className="font-medium ml-1">{course.rating.average}</span>
            <span className="text-muted-foreground">
              ({course.rating.count} reviews)
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{course.totalStudents.toLocaleString()} students</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>Updated {formatDate(course.lastUpdated)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <span>{course.language}</span>
          </div>
        </div>
      </div>

      {/* Course Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="font-bold text-lg">{course.totalDuration}</div>
            <div className="text-xs text-muted-foreground">Total Duration</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="font-bold text-lg">{course.totalModules}</div>
            <div className="text-xs text-muted-foreground">Modules</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="font-bold text-lg">{course.totalLessons}</div>
            <div className="text-xs text-muted-foreground">Lessons</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Award className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="font-bold text-lg">{course.completionRate}%</div>
            <div className="text-xs text-muted-foreground">Completion Rate</div>
          </CardContent>
        </Card>
      </div>

      {/* What You'll Learn */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            What You'll Learn
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-3">
            {course.learningObjectives.map((objective, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{objective}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {course.prerequisites.map((req, index) => (
              <li key={index} className="flex items-start gap-3 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Target Audience */}
      <Card>
        <CardHeader>
          <CardTitle>Who This Course Is For</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {course.targetAudience.map((audience, index) => (
              <li key={index} className="flex items-start gap-3 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                <span>{audience}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Course Features */}
      <Card>
        <CardHeader>
          <CardTitle>Course Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <div className="font-medium text-sm">Lifetime Access</div>
                <div className="text-xs text-muted-foreground">
                  Access course materials forever
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Award className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-sm">Certificate</div>
                <div className="text-xs text-muted-foreground">
                  {course.certificateAvailable ? 'Earn certificate upon completion' : 'No certificate available'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <BookOpen className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <div className="font-medium text-sm">Downloadable Resources</div>
                <div className="text-xs text-muted-foreground">
                  Code files and project materials
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <div className="font-medium text-sm">Community Access</div>
                <div className="text-xs text-muted-foreground">
                  Join student discussions and Q&A
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Course Outline */}
      {course.courseOutline && (
        <Card>
          <CardHeader>
            <CardTitle>Course Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{course.courseOutline}</p>
          </CardContent>
        </Card>
      )}

      {/* FAQs */}
      {course.faqs && course.faqs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {course.faqs.map((faq, index) => (
                <div key={faq.id}>
                  <h4 className="font-medium text-sm mb-2">{faq.question}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                  {index < course.faqs.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
