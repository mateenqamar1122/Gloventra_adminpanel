import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Play,
  FileText,
  CheckCircle,
  Lock,
  Clock,
  HelpCircle,
  FileDown
} from 'lucide-react';
import { CourseModule, CourseLesson, CourseProgress } from '../types/courseDetails';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

interface CourseCurriculumProps {
  modules: CourseModule[];
  progress?: CourseProgress;
  onLessonClick: (lessonId: string, moduleId: string) => void;
  currentLesson?: string;
  className?: string;
  isEnrolled?: boolean;
}

export const CourseCurriculum: React.FC<CourseCurriculumProps> = ({
  modules,
  progress,
  onLessonClick,
  currentLesson,
  className,
  isEnrolled = false
}) => {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    new Set(modules.slice(0, 2).map(m => m.id)) // Expand first 2 modules by default
  );

  const toggleModule = (moduleId: string) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded.has(moduleId)) {
      newExpanded.delete(moduleId);
    } else {
      newExpanded.add(moduleId);
    }
    setExpandedModules(newExpanded);
  };

  const getLessonIcon = (lesson: CourseLesson) => {
    if (lesson.isLocked && !isEnrolled) {
      return Lock;
    }

    if (progress?.completedLessons.includes(lesson.id)) {
      return CheckCircle;
    }

    switch (lesson.type) {
      case 'video':
        return Play;
      case 'text':
        return FileText;
      case 'quiz':
        return HelpCircle;
      case 'assignment':
        return FileDown;
      default:
        return FileText;
    }
  };

  const getLessonIconColor = (lesson: CourseLesson) => {
    if (lesson.isLocked && !isEnrolled) {
      return 'text-gray-400';
    }

    if (progress?.completedLessons.includes(lesson.id)) {
      return 'text-green-600';
    }

    if (lesson.id === currentLesson) {
      return 'text-primary';
    }

    return 'text-muted-foreground';
  };

  const getModuleProgress = (module: CourseModule) => {
    if (!progress) return 0;

    const completedLessons = module.lessons.filter(lesson =>
      progress.completedLessons.includes(lesson.id)
    ).length;

    return Math.round((completedLessons / module.lessons.length) * 100);
  };

  const getTotalDuration = () => {
    return modules.reduce((total, module) => {
      const moduleDuration = module.lessons.reduce((lessonTotal, lesson) => {
        const minutes = parseInt(lesson.duration);
        return lessonTotal + (isNaN(minutes) ? 0 : minutes);
      }, 0);
      return total + moduleDuration;
    }, 0);
  };

  const getTotalLessons = () => {
    return modules.reduce((total, module) => total + module.lessons.length, 0);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Course Curriculum</span>
          <Badge variant="secondary" className="text-xs">
            {modules.length} modules
          </Badge>
        </CardTitle>

        {/* Course Stats */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Play className="h-4 w-4" />
            {getTotalLessons()} lessons
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {formatDuration(getTotalDuration())}
          </div>
        </div>

        {/* Overall Progress */}
        {progress && isEnrolled && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{progress.progressPercentage}%</span>
            </div>
            <Progress value={progress.progressPercentage} className="h-2" />
          </div>
        )}
      </CardHeader>

      <CardContent className="p-0">
        <div className="space-y-1">
          {modules.map((module, moduleIndex) => {
            const moduleProgress = getModuleProgress(module);
            const isExpanded = expandedModules.has(module.id);
            const isModuleLocked = module.isLocked && !isEnrolled;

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
                      "w-full justify-start p-4 h-auto text-left border-b rounded-none",
                      isModuleLocked && "opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div className="flex items-center">
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-sm">
                              {moduleIndex + 1}. {module.title}
                            </h4>
                            {module.description && (
                              <p className="text-xs text-muted-foreground mt-1">
                                {module.description}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {isModuleLocked ? (
                              <Lock className="h-3 w-3" />
                            ) : (
                              <>
                                <span>{module.lessons.length} lessons</span>
                                <span>•</span>
                                <span>{module.duration}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Module Progress */}
                        {progress && isEnrolled && !isModuleLocked && (
                          <div className="flex items-center gap-2">
                            <Progress value={moduleProgress} className="h-1 flex-1" />
                            <span className="text-xs text-muted-foreground min-w-0">
                              {moduleProgress}%
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Button>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="bg-muted/30">
                    {module.lessons.map((lesson, lessonIndex) => {
                      const LessonIcon = getLessonIcon(lesson);
                      const iconColor = getLessonIconColor(lesson);
                      const isLessonLocked = lesson.isLocked && !isEnrolled;
                      const isCompleted = progress?.completedLessons.includes(lesson.id);
                      const isCurrent = lesson.id === currentLesson;

                      return (
                        <Button
                          key={lesson.id}
                          variant="ghost"
                          className={cn(
                            "w-full justify-start px-12 py-3 h-auto text-left rounded-none border-b border-muted/50 last:border-b-0",
                            isCurrent && "bg-accent",
                            isLessonLocked && "opacity-60 cursor-not-allowed"
                          )}
                          onClick={() => {
                            if (!isLessonLocked) {
                              onLessonClick(lesson.id, module.id);
                            }
                          }}
                          disabled={isLessonLocked}
                        >
                          <div className="flex items-center gap-3 w-full">
                            <LessonIcon className={cn("h-4 w-4 flex-shrink-0", iconColor)} />

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h5 className={cn(
                                  "font-medium text-sm truncate",
                                  isCurrent && "text-primary"
                                )}>
                                  {lessonIndex + 1}. {lesson.title}
                                </h5>

                                <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0 ml-2">
                                  {lesson.type !== 'quiz' && lesson.type !== 'assignment' && (
                                    <>
                                      <Clock className="h-3 w-3" />
                                      <span>{lesson.duration}</span>
                                    </>
                                  )}
                                  {lesson.type === 'quiz' && (
                                    <Badge variant="outline" className="text-xs h-5">
                                      Quiz
                                    </Badge>
                                  )}
                                  {lesson.type === 'assignment' && (
                                    <Badge variant="outline" className="text-xs h-5">
                                      Assignment
                                    </Badge>
                                  )}
                                </div>
                              </div>

                              {lesson.description && (
                                <p className="text-xs text-muted-foreground mt-1 truncate">
                                  {lesson.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>

        {/* Course Navigation Hint */}
        {!isEnrolled && (
          <div className="p-4 text-center border-t bg-muted/30">
            <p className="text-sm text-muted-foreground mb-2">
              Preview available for first few lessons
            </p>
            <p className="text-xs text-muted-foreground">
              Enroll to access full curriculum and track your progress
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
