import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Play,
  Clock,
  Users,
  Globe,
  Award,
  BookOpen,
  ArrowLeft,
  Share2,
  Heart,
  ShoppingCart,
  HelpCircle,
  FileText
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

// Local type definitions for the component
interface CourseDetailsType {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  instructor: {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    rating: number;
    totalStudents: number;
    totalCourses: number;
    totalReviews: number;
    experience: string;
    expertise: string[];
    education: string[];
    achievements: string[];
    socialLinks: {
      website?: string;
      linkedin?: string;
      youtube?: string;
    };
  };
  category: string;
  level: string;
  price: number;
  originalPrice?: number;
  duration: string;
  totalLectures: number;
  totalStudents: number;
  rating: {
    average: number;
    count: number;
    breakdown: {
      5: number;
      4: number;
      3: number;
      2: number;
      1: number;
    };
  };
  language: string;
  lastUpdated: Date;
  whatYouWillLearn: string[];
  requirements: string[];
  modules: CourseModule[];
  reviews: CourseReview[];
  features: string[];
  tags: string[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface CourseModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  lectureCount: number;
  lessons: CourseLesson[];
}

interface CourseLesson {
  id: string;
  title: string;
  type: 'video' | 'quiz' | 'assignment' | 'pdf';
  duration: string;
  isCompleted: boolean;
}

interface CourseReview {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: Date;
  helpful: number;
}

interface CourseProgress {
  courseId: string;
  completedLectures: number;
  totalLectures: number;
  progressPercentage: number;
  lastAccessedLesson: string;
  timeSpent: number;
}

interface CourseDetailsPageProps {
  className?: string;
}

const CourseDetailsPage: React.FC<CourseDetailsPageProps> = ({
  className
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [course, setCourse] = useState<CourseDetailsType | null>(null);
  const [progress, setProgress] = useState<CourseProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Mock data - Replace with actual API call
  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock course data
        const mockCourse: CourseDetailsType = {
          id: id || '1',
          title: 'Gloventra Business Fundamentals',
          description: 'Master the essentials of running a successful business on the Gloventra platform. Learn seller dashboard navigation, product management, customer service, and growth strategies to build a thriving e-commerce business.',
          shortDescription: 'Learn to build and grow your business using the Gloventra marketplace platform.',
          thumbnail: '/api/placeholder/800/450',
          instructor: {
            id: '1',
            name: 'Sarah Mitchell',
            avatar: '/api/placeholder/100/100',
            bio: 'E-commerce business strategist with 12+ years of experience helping entrepreneurs succeed on major marketplace platforms. Former Head of Seller Success at leading e-commerce companies.',
            rating: 4.9,
            totalStudents: 85000,
            totalCourses: 8,
            totalReviews: 12500,
            experience: 'Senior E-commerce Business Strategist',
            expertise: ['E-commerce Strategy', 'Marketplace Selling', 'Business Development', 'Digital Marketing', 'Customer Success', 'Growth Hacking'],
            education: ['MS Computer Science - Stanford University', 'BS Software Engineering - MIT'],
            achievements: [
              'Google Developer Expert in Web Technologies',
              'React Conf Speaker 2023',
              'Published 3 technical books on React',
              'Mentored 500+ developers'
            ],
            socialLinks: {
              website: 'https://johndoe.dev',
              linkedin: 'https://linkedin.com/in/johndoe',
              youtube: 'https://youtube.com/johndoedev'
            }
          },
          category: 'Business & Entrepreneurship',
          level: 'Beginner',
          price: 0,
          originalPrice: 79.99,
          duration: '28 hours',
          totalLectures: 94,
          totalStudents: 8420,
          rating: {
            average: 4.7,
            count: 28500,
            breakdown: {
              5: 18000,
              4: 7500,
              3: 2000,
              2: 700,
              1: 300
            }
          },
          language: 'English',
          lastUpdated: new Date('2024-01-15'),
          whatYouWillLearn: [
            'Build modern React applications from scratch',
            'Master React Hooks and functional components',
            'Learn state management with Redux and Context API',
            'Understand React Router for single-page applications',
            'Deploy React apps to production environments',
            'Write unit tests for React components'
          ],
          requirements: [
            'Basic understanding of HTML, CSS, and JavaScript',
            'No prior React experience required',
            'A computer with internet access',
            'Text editor (VS Code recommended)'
          ],
          modules: [
            {
              id: 'module-1',
              title: 'Introduction to React',
              description: 'Learn the fundamentals of React and set up your development environment',
              duration: '8 hours',
              lectureCount: 25,
              lessons: [
                {
                  id: 'lesson-1',
                  title: 'What is React?',
                  type: 'video',
                  duration: '12 min',
                  isCompleted: false
                },
                {
                  id: 'lesson-2',
                  title: 'Setting up Development Environment',
                  type: 'video',
                  duration: '18 min',
                  isCompleted: false
                }
              ]
            }
          ],
          reviews: [
            {
              id: 'review-1',
              userName: 'Sarah Johnson',
              userAvatar: '/api/placeholder/50/50',
              rating: 5,
              comment: 'Excellent course! The instructor explains everything clearly and the projects are very practical.',
              date: new Date('2024-01-10'),
              helpful: 45
            }
          ],
          features: [
            '42 hours of on-demand video',
            '15 coding exercises',
            '30 downloadable resources',
            'Full lifetime access',
            'Access on mobile and TV',
            'Certificate of completion'
          ],
          tags: ['React', 'JavaScript', 'Frontend', 'Web Development'],
          isPublished: true,
          createdAt: new Date('2023-01-01'),
          updatedAt: new Date('2024-01-15')
        };

        setCourse(mockCourse);

        // Mock enrollment status
        setIsEnrolled(Math.random() > 0.7);
        setIsWishlisted(Math.random() > 0.8);

        if (isEnrolled) {
          const mockProgress: CourseProgress = {
            courseId: id || '1',
            completedLectures: 15,
            totalLectures: 285,
            progressPercentage: 25,
            lastAccessedLesson: 'lesson-15',
            timeSpent: 180 // minutes
          };
          setProgress(mockProgress);
        }

      } catch (err) {
        setError('Failed to load course details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCourseDetails();
    }
  }, [id, isEnrolled]);

  const handleEnroll = () => {
    setIsEnrolled(true);
    // For free courses, immediately redirect to start learning
    setTimeout(() => {
      handleStartCourse();
    }, 500); // Small delay to show enrollment confirmation
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // Add wishlist logic here
  };

  const handleStartCourse = () => {
    if (course) {
      navigate(`/course/${course.id}/lecture/${course.modules[0].lessons[0].id}`);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert>
          <AlertDescription>
            {error || 'Course not found'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className={cn("min-h-screen bg-background", className)}>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/courses')}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>{course.category}</span>
                <span>•</span>
                <span>{course.level}</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold">{course.title}</h1>

              <p className="text-lg text-muted-foreground">
                {course.shortDescription}
              </p>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span className="font-semibold">{course.rating.average}</span>
                  <span className="text-muted-foreground">
                    ({course.rating.count.toLocaleString()} ratings)
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{course.totalStudents.toLocaleString()} students</span>
                </div>

                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
              </div>

              {/* Progress Bar for Enrolled Students */}
              {isEnrolled && progress && (
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Your Progress</span>
                        <span>{progress.progressPercentage}% Complete</span>
                      </div>
                      <Progress value={progress.progressPercentage} className="h-2" />
                      <div className="text-sm text-muted-foreground">
                        {progress.completedLectures} of {progress.totalLectures} lectures completed
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Course Overview */}

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">What you'll learn</h2>
                  <ul className="space-y-2">
                    {course.whatYouWillLearn.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Award className="h-4 w-4 mt-0.5 text-green-600" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Course Content */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Course content</h2>
                  <p className="text-sm text-muted-foreground">
                    {course.modules.length} sections • {course.totalLectures} lectures • {course.duration} total length
                  </p>
                  <div className="space-y-2">
                    {course.modules.map((module) => (
                      <div key={module.id} className="border rounded p-4">
                        <h3 className="font-medium">{module.title}</h3>
                        <p className="text-sm text-muted-foreground">{module.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {module.lectureCount} lectures • {module.duration}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructor */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Instructor</h2>
                  <div className="flex items-start gap-4">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">{course.instructor.name}</h3>
                      <p className="text-sm text-muted-foreground">{course.instructor.experience}</p>
                      <p className="text-sm">{course.instructor.bio}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span>⭐ {course.instructor.rating} rating</span>
                        <span>👥 {course.instructor.totalStudents.toLocaleString()} students</span>
                        <span>📚 {course.instructor.totalCourses} courses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Student feedback</h2>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-yellow-500" />
                      <span className="text-2xl font-bold">{course.rating.average}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Course Rating • {course.rating.count.toLocaleString()} ratings
                    </div>
                  </div>
                  <div className="space-y-4">
                    {course.reviews.map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex items-start gap-3">
                          <img
                            src={review.userAvatar}
                            alt={review.userName}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{review.userName}</span>
                              <div className="flex">
                                {Array.from({ length: review.rating }).map((_, i) => (
                                  <Award key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                ))}
                              </div>
                            </div>
                            <p className="text-sm">{review.comment}</p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                              <span>{review.date.toLocaleDateString()}</span>
                              <span>•</span>
                              <span>Helpful ({review.helpful})</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Access to Interactive Content */}
            {isEnrolled && course.modules && (
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-purple-600" />
                      Quick Access
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Jump directly to interactive content and assessments
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {/* Quizzes */}
                      {course.modules.flatMap(module =>
                        module.lessons?.filter(lesson => lesson.type === 'quiz') || []
                      ).map((quiz) => (
                        <Button
                          key={quiz.id}
                          variant="outline"
                          className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-purple-50 hover:border-purple-300"
                          onClick={() => navigate(`/course/${course.id}/quiz/${quiz.id}`)}
                        >
                          <div className="flex items-center gap-2 w-full">
                            <HelpCircle className="h-4 w-4 text-purple-600" />
                            <span className="font-medium text-sm text-left">{quiz.title}</span>
                          </div>
                          <div className="text-xs text-muted-foreground text-left">
                            {quiz.duration} • Quiz
                          </div>
                        </Button>
                      ))}

                      {/* Assignments */}
                      {course.modules.flatMap(module =>
                        module.lessons?.filter(lesson => lesson.type === 'assignment') || []
                      ).map((assignment) => (
                        <Button
                          key={assignment.id}
                          variant="outline"
                          className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-orange-50 hover:border-orange-300"
                          onClick={() => navigate(`/course/${course.id}/assignment/${assignment.id}`)}
                        >
                          <div className="flex items-center gap-2 w-full">
                            <FileText className="h-4 w-4 text-orange-600" />
                            <span className="font-medium text-sm text-left">{assignment.title}</span>
                          </div>
                          <div className="text-xs text-muted-foreground text-left">
                            {assignment.duration} • Assignment
                          </div>
                        </Button>
                      ))}

                      {/* PDF Resources */}
                      {course.modules.flatMap(module =>
                        module.lessons?.filter(lesson => lesson.type === 'pdf') || []
                      ).map((resource) => (
                        <Button
                          key={resource.id}
                          variant="outline"
                          className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-blue-50 hover:border-blue-300"
                          onClick={() => navigate(`/course/${course.id}/lecture/${resource.id}`)}
                        >
                          <div className="flex items-center gap-2 w-full">
                            <FileText className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-sm text-left">{resource.title}</span>
                          </div>
                          <div className="text-xs text-muted-foreground text-left">
                            {resource.duration} • PDF Resource
                          </div>
                        </Button>
                      ))}
                    </div>

                    {/* No interactive content message */}
                    {course.modules.every(module =>
                      !module.lessons?.some(lesson => ['quiz', 'assignment', 'pdf'].includes(lesson.type))
                    ) && (
                      <div className="text-center py-8 text-muted-foreground">
                        <HelpCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No interactive content available yet.</p>
                        <p className="text-sm">Quizzes and assignments will appear here once available.</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Preview/Purchase Card */}
            <Card className="sticky top-6">
              <div className="aspect-video bg-black rounded-t-lg relative overflow-hidden">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="lg" className="gap-2">
                    <Play className="h-5 w-5" />
                    Preview Course
                  </Button>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-green-600">
                    {course.price === 0 ? 'FREE' : `$${course.price}`}
                  </span>
                  {course.originalPrice && course.price === 0 && (
                    <span className="text-lg text-muted-foreground line-through">
                      ${course.originalPrice}
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {isEnrolled ? (
                    <Button onClick={handleStartCourse} className="w-full" size="lg">
                      <Play className="h-4 w-4 mr-2" />
                      Continue Learning
                    </Button>
                  ) : (
                    <Button onClick={handleEnroll} className="w-full" size="lg">
                      <Play className="h-4 w-4 mr-2" />
                      Start Learning Free
                    </Button>
                  )}

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={handleWishlist}
                      className="flex-1"
                    >
                      <Heart className={cn("h-4 w-4 mr-2", isWishlisted && "fill-current text-red-500")} />
                      {isWishlisted ? 'Wishlisted' : 'Wishlist'}
                    </Button>

                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration} on-demand video</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.totalLectures} lectures</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    <span>Full lifetime access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>Certificate of completion</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
