import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Search, BookOpen, Star, Users, Clock, Play, CheckCircle, LayoutDashboard } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { usePublishedCourses, useEnrollCourse, type CourseWithModules } from '../hooks/useCoursesData';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const Courses: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  const { data: courses = [], isLoading } = usePublishedCourses();
  const enrollMutation = useEnrollCourse();

  // Filter courses based on search
  const filteredCourses = useMemo(() => {
    if (!searchQuery) return courses;
    const query = searchQuery.toLowerCase();
    return courses.filter(course =>
      course.title.toLowerCase().includes(query) ||
      course.short_description?.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.tags?.some(tag => tag.toLowerCase().includes(query))
    );
  }, [courses, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const newSearchParams = new URLSearchParams(searchParams);
    if (query) {
      newSearchParams.set('search', query);
    } else {
      newSearchParams.delete('search');
    }
    setSearchParams(newSearchParams);
  };

  const handleEnroll = async (courseId: string) => {
    await enrollMutation.mutateAsync(courseId);
  };

  const handleStartCourse = async (courseId: string) => {
    try {
      // Fetch the first module of the course
      const { data: modules, error: modulesError } = await supabase
        .from('course_modules')
        .select('id')
        .eq('course_id', courseId)
        .order('order_index', { ascending: true })
        .limit(1);

      if (modulesError) throw modulesError;

      if (!modules || modules.length === 0) {
        toast.error('No content available for this course yet');
        return;
      }

      // Fetch the first lesson of the first module
      const { data: lessons, error: lessonsError } = await supabase
        .from('course_lessons')
        .select('id, type')
        .eq('module_id', modules[0].id)
        .order('order_index', { ascending: true })
        .limit(1);

      if (lessonsError) throw lessonsError;

      if (!lessons || lessons.length === 0) {
        toast.error('No lectures available for this course yet');
        return;
      }

      const firstLesson = lessons[0];
      
      // Navigate based on lesson type
      if (firstLesson.type === 'pdf') {
        navigate(`/course/${courseId}/lecture/${firstLesson.id}`);
      } else if (firstLesson.type === 'quiz') {
        navigate(`/course/${courseId}/quiz/${firstLesson.id}`);
      } else {
        navigate(`/course/${courseId}/lecture/${firstLesson.id}`);
      }
    } catch (error) {
      console.error('Error fetching first lecture:', error);
      toast.error('Failed to start course');
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const CourseCard: React.FC<{ course: CourseWithModules }> = ({ course }) => {
    const isEnrolled = !!course.enrollment_status;
    const progress = course.enrollment_progress || 0;
    const isCompleted = progress === 100;

    return (
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop'}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {course.is_featured && (
            <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
              Featured
            </Badge>
          )}
          {isCompleted && (
            <div className="absolute top-2 right-2 bg-green-500 text-white p-1.5 rounded-full">
              <CheckCircle className="h-4 w-4" />
            </div>
          )}
          {course.price === 0 && (
            <Badge className="absolute bottom-2 left-2 bg-green-500 text-white">
              Free
            </Badge>
          )}
        </div>

        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <Badge variant="outline" className="text-xs">{course.category}</Badge>
            <Badge className={cn("text-xs", getLevelColor(course.level))}>
              {course.level}
            </Badge>
          </div>
          <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>
        </CardHeader>

        <CardContent className="flex-grow pb-2">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {course.short_description}
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {course.duration || 'Self-paced'}
            </span>
            <span className="flex items-center gap-1">
              <Play className="h-3.5 w-3.5" />
              {course.total_lectures || 0} lectures
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {course.total_students?.toLocaleString() || 0}
            </span>
          </div>

          {isEnrolled && progress > 0 && (
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-1.5" />
            </div>
          )}
        </CardContent>

        <CardFooter className="pt-2 border-t">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-baseline gap-2">
              {course.price === 0 ? (
                <span className="text-lg font-bold text-green-600">Free</span>
              ) : (
                <>
                  <span className="text-lg font-bold">${course.price}</span>
                  {course.original_price && course.original_price > course.price && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${course.original_price}
                    </span>
                  )}
                </>
              )}
            </div>

            {isEnrolled ? (
              <Button 
                size="sm" 
                onClick={() => handleStartCourse(course.id)}
              >
                {progress > 0 ? 'Continue' : 'Start'}
              </Button>
            ) : (
              <Button 
                size="sm" 
                onClick={() => handleEnroll(course.id)}
                disabled={enrollMutation.isPending}
              >
                Enroll Now
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
    );
  };

  const LoadingSkeleton = () => (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-video w-full" />
      <CardHeader className="pb-2">
        <div className="flex gap-2 mb-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-3/4" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
      <CardFooter>
        <div className="flex justify-between w-full">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-9 w-24" />
        </div>
      </CardFooter>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Business & E-commerce Courses
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Master the skills you need to build and scale your online business
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg rounded-full shadow-lg"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{courses.length}</div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {courses.reduce((acc, c) => acc + (c.total_students || 0), 0).toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {courses.reduce((acc, c) => acc + (c.total_lectures || 0), 0)}
                </div>
                <div className="text-sm text-muted-foreground">Lectures</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">
            {searchQuery ? `Search results for "${searchQuery}"` : 'All Courses'}
            <span className="text-muted-foreground ml-2 text-lg font-normal">
              ({filteredCourses.length})
            </span>
          </h2>
          <Button asChild>
            <Link to="/courses_dashboard">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              My Learning
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <LoadingSkeleton key={i} />
            ))}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No courses found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery 
                ? "Try adjusting your search terms"
                : "Check back soon for new courses"
              }
            </p>
            {searchQuery && (
              <Button variant="outline" onClick={() => handleSearch('')}>
                Clear Search
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
