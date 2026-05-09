import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight, PlayCircle, FileText, CheckCircle, Clock, HelpCircle, FileImage, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface CourseSection {
    id: string;
    title: string;
    type: 'video' | 'quiz' | 'assignment' | 'reading' | 'pdf';
    duration?: string;
    completed: boolean;
}

interface CourseModule {
    id: string;
    title: string;
    sections: CourseSection[];
    progress: number;
}

interface Course {
    id: string;
    title: string;
    modules: CourseModule[];
    overallProgress: number;
}

interface SidebarCoursesProps {
    courseId?: string;
    currentSection?: string;
    className?: string;
}

export const SidebarCourses: React.FC<SidebarCoursesProps> = ({
                                                                  courseId,
                                                                  currentSection,
                                                                  className
                                                              }) => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(['module-1']));
    const [courseData, setCourseData] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);

    // Load course data based on courseId or URL param
    useEffect(() => {
        const loadCourseData = async () => {
            const activeCourseId = courseId || id;
            if (!activeCourseId) return;

            // Simulate API call to get course structure
            await new Promise(resolve => setTimeout(resolve, 500));

            // Mock course data based on Gloventra business courses
            const mockCourse: Course = {
                id: activeCourseId,
                title: 'Gloventra Business Fundamentals',
                overallProgress: 45,
                modules: [
                    {
                        id: 'module-1',
                        title: 'Getting Started on Gloventra',
                        progress: 75,
                        sections: [
                            { id: 'lesson-1-1', title: 'Welcome to Gloventra Business Academy', type: 'video', duration: '8 min', completed: true },
                            { id: 'lesson-1-2', title: 'Setting Up Your Seller Account', type: 'video', duration: '15 min', completed: true },
                            { id: 'lesson-1-3', title: 'Navigating the Seller Dashboard', type: 'video', duration: '12 min', completed: true },
                            { id: 'lesson-1-4', title: 'Platform Knowledge Check', type: 'quiz', duration: '10 min', completed: false },
                        ]
                    },
                    {
                        id: 'module-2',
                        title: 'Product Management Mastery',
                        progress: 40,
                        sections: [
                            { id: 'lesson-2-1', title: 'Creating Your First Product Listing', type: 'video', duration: '20 min', completed: true },
                            { id: 'lesson-2-2', title: 'Product Photography Best Practices', type: 'video', duration: '18 min', completed: false },
                            { id: 'lesson-2-3', title: 'Writing Compelling Product Descriptions', type: 'video', duration: '15 min', completed: false },
                            { id: 'lesson-2-4', title: 'Pricing Strategies for Success', type: 'video', duration: '22 min', completed: false },
                            { id: 'lesson-2-5', title: 'Create Your Product Listing', type: 'assignment', duration: '60 min', completed: false },
                        ]
                    },
                    {
                        id: 'module-3',
                        title: 'Customer Service Excellence',
                        progress: 0,
                        sections: [
                            { id: 'lesson-3-1', title: 'Building Customer Relationships', type: 'video', duration: '16 min', completed: false },
                            { id: 'lesson-3-2', title: 'Handling Customer Inquiries', type: 'video', duration: '14 min', completed: false },
                            { id: 'lesson-3-3', title: 'Managing Returns and Refunds', type: 'video', duration: '18 min', completed: false },
                            { id: 'lesson-3-4', title: 'Customer Service Scenarios', type: 'quiz', duration: '15 min', completed: false },
                        ]
                    },
                    {
                        id: 'module-4',
                        title: 'Resources & Tools',
                        progress: 0,
                        sections: [
                            { id: 'resource-1', title: 'Gloventra Seller Handbook', type: 'pdf', duration: '45 min read', completed: false },
                            { id: 'resource-2', title: 'Product Listing Templates', type: 'pdf', duration: '20 min read', completed: false },
                            { id: 'resource-3', title: 'Business Planning Worksheet', type: 'pdf', duration: '30 min read', completed: false },
                        ]
                    }
                ]
            };

            setCourseData(mockCourse);
            setLoading(false);
        };

        loadCourseData();
    }, [courseId, id]);

    const toggleModule = (moduleId: string) => {
        const newExpanded = new Set(expandedModules);
        if (newExpanded.has(moduleId)) {
            newExpanded.delete(moduleId);
        } else {
            newExpanded.add(moduleId);
        }
        setExpandedModules(newExpanded);
    };

    const handleSectionClick = (section: CourseSection) => {
        const activeCourseId = courseId || id;
        if (!activeCourseId) return;

        // Navigate based on section type
        switch (section.type) {
            case 'video':
                navigate(`/course/${activeCourseId}/lecture/${section.id}`);
                break;
            case 'quiz':
                navigate(`/course/${activeCourseId}/quiz/${section.id}`);
                break;
            case 'assignment':
                navigate(`/course/${activeCourseId}/assignment/${section.id}`);
                break;
            case 'pdf':
                navigate(`/course/${activeCourseId}/lecture/${section.id}`);
                break;
            case 'reading':
                navigate(`/course/${activeCourseId}/lecture/${section.id}`);
                break;
            default:
                console.log('Navigate to section:', section.id);
        }
    };

    const getSectionIcon = (type: CourseSection['type']) => {
        switch (type) {
            case 'video':
                return PlayCircle;
            case 'quiz':
                return HelpCircle;
            case 'assignment':
                return FileText;
            case 'reading':
                return BookOpen;
            case 'pdf':
                return FileImage;
            default:
                return FileText;
        }
    };

    if (loading) {
        return (
            <div className={cn("h-full overflow-y-auto bg-card", className)}>
                <div className="p-6">
                    <div className="animate-pulse space-y-4">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-2 bg-gray-200 rounded"></div>
                        <div className="space-y-2">
                            <div className="h-8 bg-gray-200 rounded"></div>
                            <div className="h-8 bg-gray-200 rounded"></div>
                            <div className="h-8 bg-gray-200 rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!courseData) {
        return (
            <div className={cn("h-full overflow-y-auto bg-card", className)}>
                <div className="p-6 text-center text-muted-foreground">
                    <p>Course content not available</p>
                </div>
            </div>
        );
    }

    return (
        <div className={cn("h-full overflow-y-auto bg-card", className)}>
            {/* Course Header */}
            <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-foreground mb-2">
                    {courseData.title}
                </h2>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Overall Progress</span>
                        <span>{courseData.overallProgress}%</span>
                    </div>
                    <Progress value={courseData.overallProgress} className="h-2" />
                </div>
            </div>

            {/* Course Modules */}
            <div className="p-4 space-y-2">
                {courseData.modules.map((module) => (
                    <div key={module.id} className="space-y-1">
                        <Button
                            variant="ghost"
                            className="w-full justify-start p-3 h-auto text-left hover:bg-accent/50"
                            onClick={() => toggleModule(module.id)}
                        >
                            <div className="w-full space-y-2">
                                <div className="flex items-center gap-2">
                                    {expandedModules.has(module.id) ? (
                                        <ChevronDown className="h-4 w-4 text-primary" />
                                    ) : (
                                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                    )}
                                    <span className="font-medium text-foreground">{module.title}</span>
                                </div>
                                <div className="flex items-center gap-2 ml-6">
                                    <Progress value={module.progress} className="h-1 flex-1" />
                                    <span className="text-xs text-muted-foreground">
                    {module.progress}%
                  </span>
                                </div>
                            </div>
                        </Button>

                        {expandedModules.has(module.id) && (
                            <div className="ml-4 space-y-1 border-l border-border pl-2">
                                {module.sections.map((section) => {
                                    const Icon = getSectionIcon(section.type);
                                    const isActive = section.id === currentSection;

                                    return (
                                        <Button
                                            key={section.id}
                                            variant={isActive ? "secondary" : "ghost"}
                                            className={cn(
                                                "w-full justify-start p-2 h-auto text-left hover:bg-accent/50",
                                                isActive && "bg-accent border-l-2 border-primary"
                                            )}
                                            onClick={() => handleSectionClick(section)}
                                        >
                                            <div className="flex items-center gap-3 w-full">
                                                <Icon
                                                    className={cn(
                                                        "h-4 w-4 flex-shrink-0",
                                                        section.completed
                                                            ? "text-green-600"
                                                            : section.type === 'video'
                                                                ? "text-blue-600"
                                                                : section.type === 'quiz'
                                                                    ? "text-purple-600"
                                                                    : section.type === 'assignment'
                                                                        ? "text-orange-600"
                                                                        : "text-muted-foreground"
                                                    )}
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <div className="text-sm font-medium truncate">
                                                        {section.title}
                                                    </div>
                                                    {section.duration && (
                                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                            <Clock className="h-3 w-3" />
                                                            {section.duration}
                                                        </div>
                                                    )}
                                                </div>
                                                {section.completed && (
                                                    <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                                                )}
                                            </div>
                                        </Button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
