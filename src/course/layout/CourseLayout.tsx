import React, { useState, useEffect } from 'react';
import { Outlet, useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  PlayCircle,
  HelpCircle,
  ClipboardList,
  FileText,
  Award,
  Settings,
  Users,
  BarChart3,
  Clock,
  CheckCircle,
  Lock,
  Eye,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { CourseBreadcrumbs } from '../components/CourseBreadcrumbs';
import { cn } from '@/lib/utils';

interface CourseModule {
  id: string;
  title: string;
  description?: string;
  duration: string;
  progress: number;
  isCompleted: boolean;
  isLocked: boolean;
  lessons: CourseLesson[];
}

interface CourseLesson {
  id: string;
  title: string;
  type: 'video' | 'quiz' | 'assignment' | 'pdf' | 'reading';
  duration: string;
  isCompleted: boolean;
  isLocked: boolean;
  isCurrentlyViewing?: boolean;
}

interface CourseData {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
  duration: string;
  totalLessons: number;
  completedLessons: number;
  progress: number;
  rating: number;
  enrolledStudents: number;
  modules: CourseModule[];
  certificate?: {
    available: boolean;
    earned: boolean;
    downloadUrl?: string;
  };
}

interface CourseLayoutProps {
  children?: React.ReactNode;
  showSidebar?: boolean;
  showBreadcrumbs?: boolean;
  className?: string;
}

const getIconForLessonType = (type: string) => {
  switch (type) {
    case 'video':
      return PlayCircle;
    case 'quiz':
      return HelpCircle;
    case 'assignment':
      return ClipboardList;
    case 'pdf':
      return FileText;
    case 'reading':
      return BookOpen;
    default:
      return BookOpen;
  }
};

const getColorForLessonType = (type: string, isCompleted: boolean) => {
  if (isCompleted) return 'text-green-600';

  switch (type) {
    case 'video':
      return 'text-blue-600';
    case 'quiz':
      return 'text-purple-600';
    case 'assignment':
      return 'text-orange-600';
    case 'pdf':
      return 'text-red-600';
    case 'reading':
      return 'text-gray-600';
    default:
      return 'text-gray-600';
  }
};

export const CourseLayout: React.FC<CourseLayoutProps> = ({
  children,
  showSidebar = true,
  showBreadcrumbs = true,
  className
}) => {
  const { id: courseId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [courseData, setCourseData] = useState<CourseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());

  // Mock course data - in real app, this would come from API
  useEffect(() => {
    const loadCourseData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Get course data based on courseId - this should match your actual course data
        const getCourseDataById = (id: string): CourseData => {
          switch (id) {
            case 'course-1':
              return {
                id: 'course-1',
                title: 'Gloventra Business Fundamentals',
                instructor: 'Sarah Mitchell',
                description: 'Master the essentials of running a successful business on the Gloventra platform.',
                thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&crop=center',
                duration: '28 hours',
                totalLessons: 16,
                completedLessons: 6,
                progress: 45,
                rating: 4.8,
                enrolledStudents: 8420,
                certificate: {
                  available: true,
                  earned: false
                },
                modules: [
                  {
                    id: 'module-1',
                    title: 'Getting Started on Gloventra',
                    description: 'Learn platform navigation, account setup, and business verification',
                    duration: '6 hours',
                    progress: 75,
                    isCompleted: false,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'lesson-1-1',
                        title: 'Welcome to Gloventra Business Academy',
                        type: 'video',
                        duration: '8 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-1-1')
                      },
                      {
                        id: 'lesson-1-2',
                        title: 'Setting Up Your Seller Account',
                        type: 'video',
                        duration: '15 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-1-2')
                      },
                      {
                        id: 'lesson-1-3',
                        title: 'Navigating the Seller Dashboard',
                        type: 'video',
                        duration: '12 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-1-3')
                      },
                      {
                        id: 'lesson-1-4',
                        title: 'Platform Knowledge Check',
                        type: 'quiz',
                        duration: '10 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-1-4')
                      }
                    ]
                  },
                  {
                    id: 'module-2',
                    title: 'Product Management Mastery',
                    description: 'Master product listings, photography, descriptions, and pricing',
                    duration: '10 hours',
                    progress: 40,
                    isCompleted: false,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'lesson-2-1',
                        title: 'Creating Your First Product Listing',
                        type: 'video',
                        duration: '20 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-2-1')
                      },
                      {
                        id: 'lesson-2-2',
                        title: 'Product Photography Best Practices',
                        type: 'video',
                        duration: '18 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-2-2')
                      },
                      {
                        id: 'lesson-2-3',
                        title: 'Writing Compelling Product Descriptions',
                        type: 'video',
                        duration: '15 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-2-3')
                      },
                      {
                        id: 'lesson-2-4',
                        title: 'Pricing Strategies for Success',
                        type: 'video',
                        duration: '22 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-2-4')
                      },
                      {
                        id: 'lesson-2-5',
                        title: 'Create Your Product Listing',
                        type: 'assignment',
                        duration: '60 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-2-5')
                      }
                    ]
                  },
                  {
                    id: 'module-3',
                    title: 'Customer Service Excellence',
                    description: 'Build customer relationships and handle support effectively',
                    duration: '8 hours',
                    progress: 0,
                    isCompleted: false,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'lesson-3-1',
                        title: 'Building Customer Relationships',
                        type: 'video',
                        duration: '16 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-3-1')
                      },
                      {
                        id: 'lesson-3-2',
                        title: 'Handling Customer Inquiries',
                        type: 'video',
                        duration: '14 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-3-2')
                      },
                      {
                        id: 'lesson-3-3',
                        title: 'Managing Returns and Refunds',
                        type: 'video',
                        duration: '18 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-3-3')
                      },
                      {
                        id: 'lesson-3-4',
                        title: 'Customer Service Scenarios',
                        type: 'quiz',
                        duration: '15 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-3-4')
                      }
                    ]
                  },
                  {
                    id: 'module-4',
                    title: 'Resources & Tools',
                    description: 'Access business templates, guides, and planning worksheets',
                    duration: '4 hours',
                    progress: 0,
                    isCompleted: false,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'resource-1',
                        title: 'Gloventra Seller Handbook',
                        type: 'pdf',
                        duration: '45 min read',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('resource-1')
                      },
                      {
                        id: 'resource-2',
                        title: 'Product Listing Templates',
                        type: 'pdf',
                        duration: '20 min read',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('resource-2')
                      },
                      {
                        id: 'resource-3',
                        title: 'Business Planning Worksheet',
                        type: 'pdf',
                        duration: '30 min read',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('resource-3')
                      }
                    ]
                  }
                ]
              };
            case 'course-2':
              return {
                id: 'course-2',
                title: 'E-commerce Entrepreneurship Masterclass',
                instructor: 'Marcus Rodriguez',
                description: 'Advanced strategies for scaling your online business beyond Gloventra.',
                thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center',
                duration: '52 hours',
                totalLessons: 24,
                completedLessons: 8,
                progress: 25,
                rating: 4.9,
                enrolledStudents: 3290,
                certificate: {
                  available: true,
                  earned: false
                },
                modules: [
                  {
                    id: 'module-ent-1',
                    title: 'Multi-Platform Strategy',
                    description: 'Expand beyond single platform thinking',
                    duration: '15 hours',
                    progress: 50,
                    isCompleted: false,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'lesson-ent-1-1',
                        title: 'Beyond Single Platform Thinking',
                        type: 'video',
                        duration: '25 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-1-1')
                      },
                      {
                        id: 'lesson-ent-1-2',
                        title: 'Channel Integration Strategies',
                        type: 'video',
                        duration: '30 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-1-2')
                      },
                      {
                        id: 'lesson-ent-1-3',
                        title: 'Platform Analysis & Selection',
                        type: 'video',
                        duration: '35 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-1-3')
                      },
                      {
                        id: 'lesson-ent-1-4',
                        title: 'Multi-Channel Quiz',
                        type: 'quiz',
                        duration: '15 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-1-4')
                      }
                    ]
                  },
                  {
                    id: 'module-ent-2',
                    title: 'Business Automation & Systems',
                    description: 'Implement automation for scalable growth',
                    duration: '20 hours',
                    progress: 10,
                    isCompleted: false,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'lesson-ent-2-1',
                        title: 'Automation Tools Overview',
                        type: 'video',
                        duration: '40 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-2-1')
                      },
                      {
                        id: 'lesson-ent-2-2',
                        title: 'Setting Up Automated Workflows',
                        type: 'video',
                        duration: '45 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-2-2')
                      },
                      {
                        id: 'lesson-ent-2-3',
                        title: 'Inventory Management Systems',
                        type: 'video',
                        duration: '50 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-2-3')
                      },
                      {
                        id: 'lesson-ent-2-4',
                        title: 'Build Your Automation Strategy',
                        type: 'assignment',
                        duration: '90 min',
                        isCompleted: false,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-ent-2-4')
                      }
                    ]
                  }
                ]
              };
            case 'course-3':
              return {
                id: 'course-3',
                title: 'Digital Marketing for Gloventra Sellers',
                instructor: 'Elena Vasquez',
                description: 'Master digital marketing strategies specifically for Gloventra sellers.',
                thumbnail: 'https://images.unsplash.com/photo-1432888622747-4eb9a8962d83?w=400&h=300&fit=crop&crop=center',
                duration: '34 hours',
                totalLessons: 18,
                completedLessons: 18,
                progress: 100,
                rating: 4.7,
                enrolledStudents: 6840,
                certificate: {
                  available: true,
                  earned: true
                },
                modules: [
                  {
                    id: 'module-mkt-1',
                    title: 'Gloventra SEO Optimization',
                    description: 'Optimize your listings for maximum visibility',
                    duration: '12 hours',
                    progress: 100,
                    isCompleted: true,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'lesson-mkt-1-1',
                        title: 'Understanding Gloventra Search Algorithm',
                        type: 'video',
                        duration: '30 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-1-1')
                      },
                      {
                        id: 'lesson-mkt-1-2',
                        title: 'Keyword Research for Products',
                        type: 'video',
                        duration: '25 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-1-2')
                      },
                      {
                        id: 'lesson-mkt-1-3',
                        title: 'Optimizing Product Titles and Descriptions',
                        type: 'video',
                        duration: '35 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-1-3')
                      },
                      {
                        id: 'lesson-mkt-1-4',
                        title: 'SEO Knowledge Check',
                        type: 'quiz',
                        duration: '15 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-1-4')
                      }
                    ]
                  },
                  {
                    id: 'module-mkt-2',
                    title: 'Social Media Marketing',
                    description: 'Build your brand presence on social platforms',
                    duration: '15 hours',
                    progress: 100,
                    isCompleted: true,
                    isLocked: false,
                    lessons: [
                      {
                        id: 'lesson-mkt-2-1',
                        title: 'Building Your Brand on Social Media',
                        type: 'video',
                        duration: '40 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-2-1')
                      },
                      {
                        id: 'lesson-mkt-2-2',
                        title: 'Content Creation Strategies',
                        type: 'video',
                        duration: '35 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-2-2')
                      },
                      {
                        id: 'lesson-mkt-2-3',
                        title: 'Influencer Partnerships',
                        type: 'video',
                        duration: '30 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-2-3')
                      },
                      {
                        id: 'lesson-mkt-2-4',
                        title: 'Create Your Social Media Campaign',
                        type: 'assignment',
                        duration: '120 min',
                        isCompleted: true,
                        isLocked: false,
                        isCurrentlyViewing: location.pathname.includes('lesson-mkt-2-4')
                      }
                    ]
                  }
                ]
              };
            default:
              // Default to course-1 if no match
              return getCourseDataById('course-1');
          }
        };

        const mockCourseData = getCourseDataById(courseId || 'course-1');

        setCourseData(mockCourseData);

        // Expand modules with current lesson
        const currentModules = mockCourseData.modules
          .filter(module => module.lessons.some(lesson => lesson.isCurrentlyViewing))
          .map(module => module.id);

        setExpandedModules(new Set(currentModules));

      } catch (error) {
        console.error('Failed to load course data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (courseId) {
      loadCourseData();
    }
  }, [courseId, location.pathname]);

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => {
      const newSet = new Set(prev);
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId);
      } else {
        newSet.add(moduleId);
      }
      return newSet;
    });
  };

  const handleLessonClick = (moduleId: string, lessonId: string, lesson: CourseLesson) => {
    if (lesson.isLocked) return;

    const basePath = `/course/${courseId}`;
    let path = '';

    switch (lesson.type) {
      case 'video':
        path = `${basePath}/lecture/${lessonId}`;
        break;
      case 'quiz':
        path = `${basePath}/quiz/${lessonId}`;
        break;
      case 'assignment':
        path = `${basePath}/assignment/${lessonId}`;
        break;
      case 'pdf':
        path = `${basePath}/lecture/${lessonId}`;
        break;
      default:
        path = `${basePath}/lesson/${lessonId}`;
    }

    navigate(path);
    setIsSidebarOpen(false); // Close mobile sidebar
  };

  const getCurrentModule = () => {
    if (!courseData) return null;
    return courseData.modules.find(module =>
      module.lessons.some(lesson => lesson.isCurrentlyViewing)
    );
  };

  const getCurrentLesson = () => {
    if (!courseData) return null;
    for (const module of courseData.modules) {
      const lesson = module.lessons.find(lesson => lesson.isCurrentlyViewing);
      if (lesson) return lesson;
    }
    return null;
  };

  const Sidebar = () => (
    <div className="w-80 border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="p-6 border-b">
        <div className="space-y-4">
          {/* Course Info */}
          <div>
            <h3 className="font-semibold text-lg mb-1">{courseData?.title}</h3>
            <p className="text-sm text-muted-foreground">by {courseData?.instructor}</p>
          </div>

          {/* Progress Overview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Course Progress</span>
              <span className="font-medium">{courseData?.progress}%</span>
            </div>
            <Progress value={courseData?.progress} className="h-2" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{courseData?.completedLessons} of {courseData?.totalLessons} lessons</span>
              <span>{courseData?.duration}</span>
            </div>
          </div>

          {/* Course Actions */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1" >
              <BarChart3 className="h-4 w-4 mr-2" />
              Progress
            </Button>
            {courseData?.certificate?.earned && (
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Course Content */}
      <ScrollArea className="flex-1 px-3">
        <div className="py-3 space-y-1">
          {courseData?.modules.map((module) => {
            const isExpanded = expandedModules.has(module.id);
            const completedLessons = module.lessons.filter(lesson => lesson.isCompleted).length;

            return (
              <Collapsible
                key={module.id}
                open={isExpanded}
                onOpenChange={() => toggleModule(module.id)}
              >
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-between p-3 h-auto text-left min-h-[70px]",
                      module.isLocked && "opacity-60 cursor-not-allowed"
                    )}
                    disabled={module.isLocked}
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{module.title}</span>
                        {module.isCompleted && (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        )}
                        {module.isLocked && (
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{completedLessons}/{module.lessons.length} lessons</span>
                        <span>{module.duration}</span>
                      </div>
                      <Progress value={module.progress} className="h-1" />
                    </div>
                    <ChevronRight className={cn(
                      "h-4 w-4 transition-transform flex-shrink-0 mt-0.5",
                      isExpanded && "rotate-90"
                    )} />
                  </Button>
                </CollapsibleTrigger>

                <CollapsibleContent className="space-y-1 ml-4">
                  {module.lessons.map((lesson) => {
                    const Icon = getIconForLessonType(lesson.type);
                    const iconColor = getColorForLessonType(lesson.type, lesson.isCompleted);

                    return (
                      <Button
                        key={lesson.id}
                        variant="ghost"
                        className={cn(
                          "w-full justify-start p-3 h-auto text-left min-h-[60px]",
                          lesson.isCurrentlyViewing && "bg-accent border-l-4 border-primary",
                          lesson.isLocked && "opacity-60 cursor-not-allowed"
                        )}
                        disabled={lesson.isLocked}
                        onClick={() => handleLessonClick(module.id, lesson.id, lesson)}
                      >
                        <div className="flex items-start gap-2 w-full min-w-0">
                          <Icon className={cn("h-4 w-4 flex-shrink-0 mt-0.5", iconColor)} />
                          <div className="flex-1 min-w-0 space-y-1">
                            <span className="text-sm font-medium leading-tight break-words block">{lesson.title}</span>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">
                                {lesson.duration}
                              </span>
                              <div className="flex items-center gap-1 flex-shrink-0">
                                {lesson.isCompleted && (
                                  <CheckCircle className="h-3 w-3 text-green-600" />
                                )}
                                {lesson.isLocked && (
                                  <Lock className="h-3 w-3 text-muted-foreground" />
                                )}
                                {lesson.isCurrentlyViewing && (
                                  <Eye className="h-3 w-3 text-primary" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </Button>
                    );
                  })}
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>
      </ScrollArea>

      {/* Certificate Section */}
      {courseData?.certificate?.available && (
        <div className="p-4 border-t">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-yellow-600" />
              <span className="font-medium">Certificate</span>
            </div>
            {courseData.certificate.earned ? (
              <Button className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Download Certificate
              </Button>
            ) : (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Complete all modules to earn your certificate
                </p>
                <Progress value={courseData.progress} className="h-1" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!courseData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Course not found</h2>
          <p className="text-muted-foreground mb-4">The course you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/courses')}>
            Browse Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("min-h-screen bg-background", className)}>
      {/* Breadcrumbs */}
      {showBreadcrumbs && courseData && (
        <CourseBreadcrumbs
          course={{
            ...courseData,
            modules: courseData.modules.map((module) => ({
              ...module,
              lessons: module.lessons?.map((lesson) => ({
                id: lesson.id,
                title: lesson.title,
                type: (lesson.type === 'reading'
                  ? 'pdf'
                  : (lesson.type as 'video' | 'quiz' | 'assignment' | 'pdf')),
                completed: lesson.isCompleted,
              })),
            })),
          }}
          currentModule={
            getCurrentModule()
              ? {
                  id: getCurrentModule()!.id,
                  title: getCurrentModule()!.title,
                  progress: getCurrentModule()!.progress,
                }
              : undefined
          }
          currentLesson={
            getCurrentLesson()
              ? {
                  id: getCurrentLesson()!.id,
                  title: getCurrentLesson()!.title,
                  type: (getCurrentLesson()!.type === 'reading'
                    ? 'pdf'
                    : (getCurrentLesson()!.type as 'video' | 'quiz' | 'assignment' | 'pdf')),
                  completed: getCurrentLesson()!.isCompleted,
                }
              : undefined
          }
        />
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        {showSidebar && (
          <div className="hidden lg:flex">
            <Sidebar />
          </div>
        )}

        {/* Mobile Sidebar */}
        {showSidebar && (
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="fixed top-4 left-4 z-40 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <Sidebar />
            </SheetContent>
          </Sheet>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {children || <Outlet />}
        </div>
      </div>
    </div>
  );
};

export default CourseLayout;
