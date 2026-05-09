import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipBack,
  SkipForward,
  Bookmark,
  MessageSquare,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  PlusCircle,
  Edit3,
  Trash2,
  RotateCcw,
  FileText,
  Globe,
  BarChart3,
  PlayCircle,
  FileQuestion,
  ClipboardList,
  ChevronDown,
  ChevronUp,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { toast } from 'sonner';
import { useLectureProgress } from '@/hooks/useLectureProgress';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';

interface LectureNote {
  id: string;
  timestamp: number;
  content: string;
  createdAt: string;
  updatedAt?: string;
  isBookmark?: boolean;
}

interface Lesson {
  id: string;
  title: string;
  type: string;
  duration: string | null;
  content_url: string | null;
  description: string | null;
  order_index: number;
  is_preview: boolean | null;
  is_completed?: boolean;
}

interface Module {
  id: string;
  title: string;
  description: string | null;
  order_index: number;
  lessons: Lesson[];
}

interface CourseData {
  id: string;
  title: string;
  thumbnail: string | null;
  modules: Module[];
}

interface LectureData {
  id: string;
  title: string;
  description: string | null;
  videoUrl: string;
  duration: number;
  thumbnail: string | null;
  type: string;
  nextLecture?: { id: string; title: string; type: string } | null;
  prevLecture?: { id: string; title: string; type: string } | null;
}

const LecturePlayer: React.FC = () => {
  const { id: courseId, lectureId } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [lectureData, setLectureData] = useState<LectureData | null>(null);
  const [courseData, setCourseData] = useState<CourseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedModules, setExpandedModules] = useState<string[]>([]);

  // Video player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);

  // UI state
  const [showNotes, setShowNotes] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [editingNote, setEditingNote] = useState<LectureNote | null>(null);
  const [showAddNoteDialog, setShowAddNoteDialog] = useState(false);

  // Use the lecture progress hook
  const {
    progress,
    updateProgress,
    markAsCompleted,
    addNote,
    updateNote,
    deleteNote,
    getProgressPercentage
  } = useLectureProgress({
    lectureId: lectureId || '',
    courseId: courseId || '',
    autoSave: true
  });

  // Load course and lecture data from Supabase
  useEffect(() => {
    const loadData = async () => {
      if (!courseId || !lectureId) return;

      try {
        setLoading(true);

        // Get current user for enrollment check
        const { data: { user } } = await supabase.auth.getUser();

        // Fetch course with modules and lessons
        const { data: course, error: courseError } = await supabase
          .from('courses')
          .select('id, title, thumbnail')
          .eq('id', courseId)
          .maybeSingle();

        if (courseError) throw courseError;
        if (!course) {
          toast.error('Course not found');
          navigate('/courses');
          return;
        }

        // Fetch modules
        const { data: modules, error: modulesError } = await supabase
          .from('course_modules')
          .select('id, title, description, order_index')
          .eq('course_id', courseId)
          .order('order_index');

        if (modulesError) throw modulesError;

        // Fetch all lessons for this course
        const { data: lessons, error: lessonsError } = await supabase
          .from('course_lessons')
          .select('id, title, type, duration, content_url, description, order_index, is_preview, module_id')
          .in('module_id', modules?.map(m => m.id) || [])
          .order('order_index');

        if (lessonsError) throw lessonsError;

        // Get user's lesson progress if logged in
        let lessonProgress: Record<string, boolean> = {};
        if (user) {
          const { data: progressData } = await supabase
            .from('lesson_progress')
            .select('lesson_id, is_completed')
            .eq('user_id', user.id)
            .in('lesson_id', lessons?.map(l => l.id) || []);

          if (progressData) {
            lessonProgress = progressData.reduce((acc, p) => {
              acc[p.lesson_id] = p.is_completed || false;
              return acc;
            }, {} as Record<string, boolean>);
          }
        }

        // Build course data with modules and lessons
        const courseDataWithModules: CourseData = {
          id: course.id,
          title: course.title,
          thumbnail: course.thumbnail,
          modules: (modules || []).map(module => ({
            ...module,
            lessons: (lessons || [])
              .filter(l => l.module_id === module.id)
              .map(l => ({
                ...l,
                is_completed: lessonProgress[l.id] || false
              }))
          }))
        };

        setCourseData(courseDataWithModules);

        // Find the current lesson
        const currentLesson = lessons?.find(l => l.id === lectureId);
        if (!currentLesson) {
          toast.error('Lecture not found');
          navigate(`/courses/${courseId}`);
          return;
        }

        // Find previous and next lectures
        const allLessons = courseDataWithModules.modules.flatMap(m => m.lessons);
        const currentIndex = allLessons.findIndex(l => l.id === lectureId);
        const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
        const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

        // Parse duration string to seconds (e.g., "15:30" -> 930)
        const parseDuration = (durationStr: string | null): number => {
          if (!durationStr) return 0;
          const parts = durationStr.split(':').map(Number);
          if (parts.length === 2) {
            return parts[0] * 60 + parts[1];
          } else if (parts.length === 3) {
            return parts[0] * 3600 + parts[1] * 60 + parts[2];
          }
          return 0;
        };

        const lectureDataFromDB: LectureData = {
          id: currentLesson.id,
          title: currentLesson.title,
          description: currentLesson.description,
          videoUrl: currentLesson.content_url || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          duration: parseDuration(currentLesson.duration),
          thumbnail: course.thumbnail,
          type: currentLesson.type,
          prevLecture: prevLesson ? { id: prevLesson.id, title: prevLesson.title, type: prevLesson.type } : null,
          nextLecture: nextLesson ? { id: nextLesson.id, title: nextLesson.title, type: nextLesson.type } : null,
        };

        setLectureData(lectureDataFromDB);

        // Expand the module containing the current lesson
        const currentModule = modules?.find(m => 
          lessons?.some(l => l.id === lectureId && l.module_id === m.id)
        );
        if (currentModule) {
          setExpandedModules([currentModule.id]);
        }

      } catch (error) {
        console.error('Failed to load lecture:', error);
        toast.error('Failed to load lecture');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [courseId, lectureId, navigate]);

  // Video event handlers
  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      setCurrentTime(current);
      updateProgress(current, duration);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const videoDuration = videoRef.current.duration;
      setDuration(videoDuration);

      // Restore saved progress
      if (progress?.currentTime && progress.currentTime > 0) {
        videoRef.current.currentTime = progress.currentTime;
      }
    }
  };

  const handleSeek = (value: number[]) => {
    const time = (value[0] / 100) * duration;
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0] / 100;
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, currentTime - 10);
    }
  };

  const skipForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(duration, currentTime + 10);
    }
  };

  const changePlaybackRate = (rate: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      setPlaybackRate(rate);
    }
  };

  const handleAddNote = () => {
    if (newNote.trim() && videoRef.current) {
      addNote(videoRef.current.currentTime, newNote.trim());
      setNewNote('');
      setShowAddNoteDialog(false);
      toast.success('Note added successfully');
    }
  };

  const handleUpdateNote = (noteId: string, content: string) => {
    updateNote(noteId, content);
    setEditingNote(null);
    toast.success('Note updated successfully');
  };

  const handleDeleteNote = (noteId: string) => {
    deleteNote(noteId);
    toast.success('Note deleted successfully');
  };

  const jumpToTimestamp = (timestamp: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = timestamp;
    }
  };

  const handleMarkComplete = async () => {
    markAsCompleted();
    updateProgress(duration, duration);
    
    // Also update in Supabase
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user && lectureId) {
        await supabase
          .from('lesson_progress')
          .upsert({
            user_id: user.id,
            lesson_id: lectureId,
            is_completed: true,
            completed_at: new Date().toISOString(),
            progress_seconds: Math.floor(duration)
          }, { onConflict: 'user_id,lesson_id' });
      }
    } catch (error) {
      console.error('Failed to update progress in database:', error);
    }

    toast.success('Lecture marked as completed!');

    // Auto-navigate to next lecture if available
    if (lectureData?.nextLecture) {
      setTimeout(() => {
        navigateToLesson(lectureData.nextLecture!.id, lectureData.nextLecture!.type);
      }, 2000);
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAddBookmark = () => {
    addNote(currentTime, `Bookmark at ${formatDuration(currentTime)}`, { isBookmark: true });
    toast.success('Bookmark added!');
  };

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const navigateToLesson = (lessonId: string, lessonType: string) => {
    if (lessonType === 'quiz') {
      navigate(`/course/${courseId}/quiz/${lessonId}`);
    } else if (lessonType === 'assignment') {
      navigate(`/course/${courseId}/assignment/${lessonId}`);
    } else {
      navigate(`/course/${courseId}/lecture/${lessonId}`);
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <PlayCircle className="h-4 w-4" />;
      case 'pdf':
        return <FileText className="h-4 w-4" />;
      case 'quiz':
        return <FileQuestion className="h-4 w-4" />;
      case 'assignment':
        return <ClipboardList className="h-4 w-4" />;
      default:
        return <PlayCircle className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!lectureData || !courseData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Lecture not found</h2>
          <p className="text-muted-foreground mb-4">The lecture you're looking for doesn't exist.</p>
          <Button onClick={() => navigate(`/courses`)}>
            Back to Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Course Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/courses')}
            className="mb-2"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
          <h1 className="text-xl font-bold text-foreground">{courseData.title}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Course Content Sidebar */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="sticky top-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Course Content</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[600px]">
                  {courseData.modules.map((module) => (
                    <Collapsible
                      key={module.id}
                      open={expandedModules.includes(module.id)}
                      onOpenChange={() => toggleModule(module.id)}
                    >
                      <CollapsibleTrigger className="w-full">
                        <div className="flex items-center justify-between p-4 hover:bg-accent/50 transition-colors border-b">
                          <div className="text-left">
                            <p className="font-medium text-sm">{module.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {module.lessons.length} lessons
                            </p>
                          </div>
                          {expandedModules.includes(module.id) ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="bg-muted/30">
                          {module.lessons.map((lesson) => (
                            <button
                              key={lesson.id}
                              onClick={() => navigateToLesson(lesson.id, lesson.type)}
                              className={cn(
                                "w-full flex items-center gap-3 p-3 pl-6 text-left hover:bg-accent/50 transition-colors border-b border-muted",
                                lesson.id === lectureId && "bg-primary/10 border-l-2 border-l-primary"
                              )}
                            >
                              <div className={cn(
                                "flex-shrink-0",
                                lesson.is_completed ? "text-green-500" : "text-muted-foreground"
                              )}>
                                {lesson.is_completed ? (
                                  <CheckCircle className="h-4 w-4" />
                                ) : (
                                  getLessonIcon(lesson.type)
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={cn(
                                  "text-sm truncate",
                                  lesson.id === lectureId && "font-medium text-primary"
                                )}>
                                  {lesson.title}
                                </p>
                                {lesson.duration && (
                                  <p className="text-xs text-muted-foreground">
                                    {lesson.duration}
                                  </p>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Video Player */}
          <div className="lg:col-span-3 space-y-6 order-1 lg:order-2">
            {/* Video Container */}
            <Card className="overflow-hidden">
              <div className="relative bg-black aspect-video">
                <video
                  ref={videoRef}
                  className="w-full h-full"
                  poster={lectureData.thumbnail || undefined}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onMouseEnter={() => setShowControls(true)}
                  onMouseLeave={() => setShowControls(true)}
                >
                  <source src={lectureData.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Video Controls Overlay */}
                <div className={cn(
                  "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity",
                  showControls ? "opacity-100" : "opacity-0"
                )}>
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <Slider
                      value={[duration > 0 ? (currentTime / duration) * 100 : 0]}
                      onValueChange={handleSeek}
                      className="w-full"
                      max={100}
                      step={0.1}
                    />
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={skipBackward}
                              className="text-white hover:bg-white/20"
                            >
                              <SkipBack className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Skip back 10s</TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={isPlaying ? handlePause : handlePlay}
                              className="text-white hover:bg-white/20"
                            >
                              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>{isPlaying ? 'Pause' : 'Play'}</TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={skipForward}
                              className="text-white hover:bg-white/20"
                            >
                              <SkipForward className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Skip forward 10s</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={toggleMute}
                          className="text-white hover:bg-white/20"
                        >
                          {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </Button>
                        <Slider
                          value={[isMuted ? 0 : volume * 100]}
                          onValueChange={handleVolumeChange}
                          className="w-20"
                          max={100}
                        />
                      </div>

                      <span className="text-white text-sm ml-4">
                        {formatDuration(currentTime)} / {formatDuration(duration)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                            {playbackRate}x
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((rate) => (
                            <DropdownMenuItem
                              key={rate}
                              onClick={() => changePlaybackRate(rate)}
                              className={rate === playbackRate ? 'bg-accent' : ''}
                            >
                              {rate}x
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleFullscreen}
                        className="text-white hover:bg-white/20"
                      >
                        {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Lecture Info */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <h2 className="text-2xl font-bold">{lectureData.title}</h2>
                  {lectureData.description && (
                    <p className="text-muted-foreground">{lectureData.description}</p>
                  )}

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatDuration(lectureData.duration || duration)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BarChart3 className="h-4 w-4" />
                      <span>{getProgressPercentage()}% completed</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {progress?.completed ? (
                    <Badge variant="default" className="gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Completed
                    </Badge>
                  ) : (
                    <Button onClick={handleMarkComplete}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Complete
                    </Button>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Progress</span>
                  <span>{getProgressPercentage()}%</span>
                </div>
                <Progress value={getProgressPercentage()} className="h-2" />
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <div>
                {lectureData.prevLecture && (
                  <Button
                    variant="outline"
                    onClick={() => navigateToLesson(lectureData.prevLecture!.id, lectureData.prevLecture!.type)}
                    className="gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                )}
              </div>

              <div>
                {lectureData.nextLecture && (
                  <Button
                    onClick={() => navigateToLesson(lectureData.nextLecture!.id, lectureData.nextLecture!.type)}
                    className="gap-2"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Tabs for Notes */}
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button
                  variant={showNotes ? 'default' : 'outline'}
                  onClick={() => {
                    setShowNotes(!showNotes);
                    setShowTranscript(false);
                  }}
                  className="gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  Notes ({progress?.notes?.length || 0})
                </Button>
              </div>

              {/* Notes Section */}
              {showNotes && (
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle>Lecture Notes</CardTitle>
                      <Dialog open={showAddNoteDialog} onOpenChange={setShowAddNoteDialog}>
                        <DialogTrigger asChild>
                          <Button size="sm" className="gap-2">
                            <PlusCircle className="h-4 w-4" />
                            Add Note
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add Note</DialogTitle>
                            <DialogDescription>
                              Add a note at {formatDuration(currentTime)}
                            </DialogDescription>
                          </DialogHeader>
                          <Textarea
                            placeholder="Enter your note..."
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            className="min-h-[100px]"
                          />
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setShowAddNoteDialog(false)}>
                              Cancel
                            </Button>
                            <Button onClick={handleAddNote} disabled={!newNote.trim()}>
                              Add Note
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-64">
                      {progress?.notes?.length ? (
                        <div className="space-y-3">
                          {progress.notes
                            .sort((a, b) => a.timestamp - b.timestamp)
                            .map((note) => (
                              <div key={note.id} className="border rounded p-3 space-y-2">
                                <div className="flex items-center justify-between">
                                  <Button
                                    variant="link"
                                    size="sm"
                                    onClick={() => jumpToTimestamp(note.timestamp)}
                                    className="p-0 h-auto text-primary"
                                  >
                                    {formatDuration(note.timestamp)}
                                  </Button>
                                  <div className="flex items-center gap-1">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setEditingNote(note)}
                                    >
                                      <Edit3 className="h-3 w-3" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleDeleteNote(note.id)}
                                      className="text-destructive hover:text-destructive"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>
                                {editingNote?.id === note.id ? (
                                  <div className="space-y-2">
                                    <Textarea
                                      value={editingNote.content}
                                      onChange={(e) => setEditingNote({
                                        ...editingNote,
                                        content: e.target.value
                                      })}
                                      className="min-h-[60px]"
                                    />
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        onClick={() => handleUpdateNote(note.id, editingNote.content)}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setEditingNote(null)}
                                      >
                                        Cancel
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <p className="text-sm">{note.content}</p>
                                )}
                              </div>
                            ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No notes yet. Add your first note!</p>
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button variant="outline" className="gap-2" onClick={() => setShowAddNoteDialog(true)}>
                  <PlusCircle className="h-4 w-4" />
                  Add Note
                </Button>

                <Button variant="outline" className="gap-2" onClick={handleAddBookmark}>
                  <Bookmark className="h-4 w-4" />
                  Bookmark
                </Button>

                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = 0;
                      toast.info('Lecture restarted.');
                    }
                  }}
                >
                  <RotateCcw className="h-4 w-4" />
                  Restart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LecturePlayer;
