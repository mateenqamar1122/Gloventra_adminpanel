import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronRight,
  Home,
  BookOpen,
  PlayCircle,
  FileText,
  ClipboardList,
  HelpCircle,
  Award,
  Users,
  Settings,
  ChevronDown
} from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
  progress?: number;
  badge?: string | number;
  dropdown?: Array<{
    label: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
    badge?: string | number;
  }>;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  progress?: number;
  modules?: Array<{
    id: string;
    title: string;
    progress?: number;
    lessons?: Array<{
      id: string;
      title: string;
      type: 'video' | 'quiz' | 'assignment' | 'pdf';
      completed?: boolean;
    }>;
  }>;
}

export interface CourseBreadcrumbsProps {
  course?: Course;
  currentModule?: {
    id: string;
    title: string;
    progress?: number;
  };
  currentLesson?: {
    id: string;
    title: string;
    type: 'video' | 'quiz' | 'assignment' | 'pdf';
    completed?: boolean;
  };
  customItems?: BreadcrumbItem[];
  showProgress?: boolean;
  showIcons?: boolean;
  maxWidth?: string;
  className?: string;
  onNavigate?: (href: string) => void;
}

const getIconForType = (type: string) => {
  switch (type) {
    case 'video':
    case 'lecture':
      return PlayCircle;
    case 'quiz':
      return HelpCircle;
    case 'assignment':
      return ClipboardList;
    case 'pdf':
    case 'document':
      return FileText;
    case 'certificate':
      return Award;
    case 'users':
    case 'students':
      return Users;
    case 'settings':
      return Settings;
    default:
      return BookOpen;
  }
};

const getTypeColor = (type: string, completed?: boolean) => {
  if (completed) return 'text-green-600';

  switch (type) {
    case 'video':
    case 'lecture':
      return 'text-blue-600';
    case 'quiz':
      return 'text-purple-600';
    case 'assignment':
      return 'text-orange-600';
    case 'pdf':
    case 'document':
      return 'text-red-600';
    case 'certificate':
      return 'text-yellow-600';
    default:
      return 'text-gray-600';
  }
};

export const CourseBreadcrumbs: React.FC<CourseBreadcrumbsProps> = ({
  course,
  currentModule,
  currentLesson,
  customItems,
  showProgress = true,
  showIcons = true,
  maxWidth = 'max-w-6xl',
  className,
  onNavigate
}) => {
  const location = useLocation();

  // Auto-generate breadcrumb items based on current route if no custom items provided
  const generateBreadcrumbItems = (): BreadcrumbItem[] => {
    const items: BreadcrumbItem[] = [];

    // Home
    items.push({
      label: 'Home',
      href: '/',
      icon: Home
    });

    // Courses or Dashboard
    if (location.pathname.includes('/courses_dashboard')) {
      items.push({
        label: 'My Learning',
        href: '/courses_dashboard',
        icon: BookOpen
      });
    } else if (location.pathname.includes('/course')) {
      items.push({
        label: 'Courses',
        href: '/courses',
        icon: BookOpen
      });
    }

    // Course
    if (course) {
      items.push({
        label: course.title,
        href: `/course/${course.id}`,
        icon: BookOpen,
        progress: course.progress,
        dropdown: course.modules?.map(module => ({
          label: module.title,
          href: `/course/${course.id}/module/${module.id}`,
          icon: BookOpen,
          badge: module.progress ? `${Math.round(module.progress)}%` : undefined
        }))
      });
    }

    // Module
    if (currentModule) {
      items.push({
        label: currentModule.title,
        href: `/course/${course?.id}/module/${currentModule.id}`,
        icon: BookOpen,
        progress: currentModule.progress
      });
    }

    // Current Lesson
    if (currentLesson) {
      const Icon = getIconForType(currentLesson.type);
      items.push({
        label: currentLesson.title,
        icon: Icon,
        isActive: true,
        badge: currentLesson.completed ? 'Completed' : undefined
      });
    }

    return items;
  };

  const breadcrumbItems = customItems || generateBreadcrumbItems();

  const handleNavigation = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
    }
  };

  const truncateText = (text: string, maxLength: number = 30) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
  };

  return (
    <div className={cn('w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60', className)}>
      <div className={cn('container mx-auto px-4 py-3', maxWidth)}>
        <Breadcrumb>
          <BreadcrumbList className="flex-wrap">
            {breadcrumbItems.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1;
              const Icon = showIcons && item.icon ? item.icon : null;
              const iconColor = item.isActive
                ? getTypeColor(currentLesson?.type || 'default', currentLesson?.completed)
                : 'text-muted-foreground';

              return (
                <React.Fragment key={index}>
                  <BreadcrumbItem>
                    {isLast || !item.href ? (
                      <BreadcrumbPage className="flex items-center gap-2 max-w-[200px] sm:max-w-none">
                        {Icon && <Icon className={cn('h-4 w-4', iconColor)} />}
                        <span className="truncate" title={item.label}>
                          {truncateText(item.label)}
                        </span>
                        {item.badge && (
                          <Badge variant={item.isActive ? 'default' : 'secondary'} className="text-xs">
                            {item.badge}
                          </Badge>
                        )}
                        {showProgress && item.progress !== undefined && (
                          <div className="hidden sm:flex items-center gap-2 ml-2">
                            <Progress value={item.progress} className="w-16 h-1" />
                            <span className="text-xs text-muted-foreground">
                              {Math.round(item.progress)}%
                            </span>
                          </div>
                        )}
                      </BreadcrumbPage>
                    ) : item.dropdown && item.dropdown.length > 0 ? (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-auto p-0 text-foreground hover:text-foreground/80"
                          >
                            <div className="flex items-center gap-2">
                              {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                              <span className="truncate max-w-[150px] sm:max-w-none" title={item.label}>
                                {truncateText(item.label)}
                              </span>
                              <ChevronDown className="h-3 w-3" />
                              {item.badge && (
                                <Badge variant="secondary" className="text-xs ml-1">
                                  {item.badge}
                                </Badge>
                              )}
                            </div>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-64">
                          {item.dropdown.map((dropdownItem, dropdownIndex) => {
                            const DropdownIcon = dropdownItem.icon;
                            return (
                              <DropdownMenuItem key={dropdownIndex} asChild>
                                <Link
                                  to={dropdownItem.href}
                                  onClick={() => handleNavigation(dropdownItem.href)}
                                  className="flex items-center gap-3 w-full"
                                >
                                  {DropdownIcon && <DropdownIcon className="h-4 w-4" />}
                                  <span className="flex-1 truncate">{dropdownItem.label}</span>
                                  {dropdownItem.badge && (
                                    <Badge variant="outline" className="text-xs">
                                      {dropdownItem.badge}
                                    </Badge>
                                  )}
                                </Link>
                              </DropdownMenuItem>
                            );
                          })}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link
                          to={item.href}
                          onClick={() => handleNavigation(item.href)}
                          className="flex items-center gap-2 hover:text-foreground/80 max-w-[200px] sm:max-w-none"
                        >
                          {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                          <span className="truncate" title={item.label}>
                            {truncateText(item.label)}
                          </span>
                          {item.badge && (
                            <Badge variant="secondary" className="text-xs ml-1">
                              {item.badge}
                            </Badge>
                          )}
                          {showProgress && item.progress !== undefined && (
                            <div className="hidden sm:flex items-center gap-2 ml-2">
                              <Progress value={item.progress} className="w-16 h-1" />
                              <span className="text-xs text-muted-foreground">
                                {Math.round(item.progress)}%
                              </span>
                            </div>
                          )}
                        </Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {!isLast && (
                    <BreadcrumbSeparator>
                      <ChevronRight className="h-4 w-4" />
                    </BreadcrumbSeparator>
                  )}
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>

        {/* Course Progress Bar (Mobile) */}
        {showProgress && course?.progress !== undefined && (
          <div className="sm:hidden mt-3 space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Course Progress</span>
              <span>{Math.round(course.progress)}%</span>
            </div>
            <Progress value={course.progress} className="h-1" />
          </div>
        )}

        {/* Module Progress Bar (Mobile) */}
        {showProgress && currentModule?.progress !== undefined && (
          <div className="sm:hidden mt-2 space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Module Progress</span>
              <span>{Math.round(currentModule.progress)}%</span>
            </div>
            <Progress value={currentModule.progress} className="h-1" />
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseBreadcrumbs;
