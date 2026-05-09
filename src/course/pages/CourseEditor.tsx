import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2, GripVertical, Video, FileText, HelpCircle, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import {
  useCourseDetails,
  useCourseManagement,
  useModuleManagement,
  useLessonManagement,
  CreateCourseInput,
} from '../hooks/useCourses';

const lessonTypeIcons = {
  video: Video,
  pdf: FileText,
  quiz: HelpCircle,
  assignment: BookOpen,
  reading: FileText,
};

const CourseEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const { course, modules, loading: courseLoading, refetch } = useCourseDetails(id);
  const { createCourse, updateCourse, loading: courseActionLoading } = useCourseManagement();
  const { createModule, updateModule, deleteModule, loading: moduleLoading } = useModuleManagement();
  const { createLesson, updateLesson, deleteLesson, loading: lessonLoading } = useLessonManagement();

  // Form state
  const [formData, setFormData] = useState<CreateCourseInput>({
    title: '',
    description: '',
    short_description: '',
    thumbnail: '',
    category: 'General',
    level: 'Beginner',
    price: 0,
    original_price: undefined,
    duration: '',
    language: 'English',
    requirements: [],
    what_you_will_learn: [],
    tags: [],
    is_published: false,
    is_featured: false,
  });

  const [requirementInput, setRequirementInput] = useState('');
  const [learningInput, setLearningInput] = useState('');
  const [tagInput, setTagInput] = useState('');

  // Module/Lesson dialogs
  const [moduleDialogOpen, setModuleDialogOpen] = useState(false);
  const [lessonDialogOpen, setLessonDialogOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<{ id?: string; title: string; description: string } | null>(null);
  const [editingLesson, setEditingLesson] = useState<{
    id?: string;
    module_id: string;
    title: string;
    type: 'video' | 'quiz' | 'assignment' | 'pdf' | 'reading';
    duration: string;
    content_url: string;
    description: string;
    is_preview: boolean;
  } | null>(null);

  // Load course data for editing
  useEffect(() => {
    if (course) {
      setFormData({
        title: course.title,
        description: course.description || '',
        short_description: course.short_description || '',
        thumbnail: course.thumbnail || '',
        category: course.category,
        level: course.level as 'Beginner' | 'Intermediate' | 'Advanced',
        price: course.price,
        original_price: course.original_price || undefined,
        duration: course.duration || '',
        language: course.language || 'English',
        requirements: course.requirements || [],
        what_you_will_learn: course.what_you_will_learn || [],
        tags: course.tags || [],
        is_published: course.is_published || false,
        is_featured: course.is_featured || false,
      });
    }
  }, [course]);

  const handleInputChange = (field: keyof CreateCourseInput, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddRequirement = () => {
    if (requirementInput.trim()) {
      handleInputChange('requirements', [...(formData.requirements || []), requirementInput.trim()]);
      setRequirementInput('');
    }
  };

  const handleRemoveRequirement = (index: number) => {
    handleInputChange('requirements', (formData.requirements || []).filter((_, i) => i !== index));
  };

  const handleAddLearning = () => {
    if (learningInput.trim()) {
      handleInputChange('what_you_will_learn', [...(formData.what_you_will_learn || []), learningInput.trim()]);
      setLearningInput('');
    }
  };

  const handleRemoveLearning = (index: number) => {
    handleInputChange('what_you_will_learn', (formData.what_you_will_learn || []).filter((_, i) => i !== index));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !(formData.tags || []).includes(tagInput.trim())) {
      handleInputChange('tags', [...(formData.tags || []), tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    handleInputChange('tags', (formData.tags || []).filter(t => t !== tag));
  };

  const handleSaveCourse = async () => {
    if (!formData.title.trim()) {
      toast.error('Course title is required');
      return;
    }

    try {
      if (isEditing && id) {
        await updateCourse(id, formData);
      } else {
        const newCourse = await createCourse(formData);
        if (newCourse) {
          navigate(`/instructor/courses/${newCourse.id}/edit`);
        }
      }
    } catch (err) {
      // Error handled in hook
    }
  };

  const handleSaveModule = async () => {
    if (!editingModule || !editingModule.title.trim()) {
      toast.error('Module title is required');
      return;
    }

    try {
      if (editingModule.id) {
        await updateModule(editingModule.id, {
          title: editingModule.title,
          description: editingModule.description,
        });
      } else if (id) {
        await createModule(id, editingModule.title, editingModule.description, modules.length);
      }
      refetch();
      setModuleDialogOpen(false);
      setEditingModule(null);
    } catch (err) {
      // Error handled in hook
    }
  };

  const handleDeleteModule = async (moduleId: string) => {
    try {
      await deleteModule(moduleId);
      refetch();
    } catch (err) {
      // Error handled in hook
    }
  };

  const handleSaveLesson = async () => {
    if (!editingLesson || !editingLesson.title.trim()) {
      toast.error('Lesson title is required');
      return;
    }

    try {
      if (editingLesson.id) {
        await updateLesson(editingLesson.id, {
          title: editingLesson.title,
          type: editingLesson.type,
          duration: editingLesson.duration,
          content_url: editingLesson.content_url,
          description: editingLesson.description,
          is_preview: editingLesson.is_preview,
        });
      } else {
        const module = modules.find(m => m.id === editingLesson.module_id);
        await createLesson(editingLesson.module_id, {
          title: editingLesson.title,
          type: editingLesson.type,
          duration: editingLesson.duration,
          content_url: editingLesson.content_url,
          description: editingLesson.description,
          is_preview: editingLesson.is_preview,
          order_index: module?.lessons.length || 0,
        });
      }
      refetch();
      setLessonDialogOpen(false);
      setEditingLesson(null);
    } catch (err) {
      // Error handled in hook
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    try {
      await deleteLesson(lessonId);
      refetch();
    } catch (err) {
      // Error handled in hook
    }
  };

  if (isEditing && courseLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Skeleton className="h-8 w-48 mb-8" />
        <Card>
          <CardContent className="p-6 space-y-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/instructor/courses')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">
            {isEditing ? 'Edit Course' : 'Create Course'}
          </h1>
        </div>
        <Button onClick={handleSaveCourse} disabled={courseActionLoading}>
          <Save className="h-4 w-4 mr-2" />
          {courseActionLoading ? 'Saving...' : 'Save Course'}
        </Button>
      </div>

      <div className="space-y-8">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Course Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter course title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="short_description">Short Description</Label>
              <Input
                id="short_description"
                value={formData.short_description}
                onChange={(e) => handleInputChange('short_description', e.target.value)}
                placeholder="Brief description for course cards"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Full Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Detailed course description"
                rows={5}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="thumbnail">Thumbnail URL</Label>
              <Input
                id="thumbnail"
                value={formData.thumbnail}
                onChange={(e) => handleInputChange('thumbnail', e.target.value)}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Input
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  placeholder="e.g., Programming"
                />
              </div>

              <div className="space-y-2">
                <Label>Level</Label>
                <Select
                  value={formData.level}
                  onValueChange={(value) => handleInputChange('level', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Language</Label>
                <Input
                  value={formData.language}
                  onChange={(e) => handleInputChange('language', e.target.value)}
                  placeholder="English"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="original_price">Original Price ($)</Label>
                <Input
                  id="original_price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.original_price || ''}
                  onChange={(e) => handleInputChange('original_price', parseFloat(e.target.value) || undefined)}
                  placeholder="For showing discounts"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  placeholder="e.g., 10 hours"
                />
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Switch
                  id="is_published"
                  checked={formData.is_published}
                  onCheckedChange={(checked) => handleInputChange('is_published', checked)}
                />
                <Label htmlFor="is_published">Published</Label>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  id="is_featured"
                  checked={formData.is_featured}
                  onCheckedChange={(checked) => handleInputChange('is_featured', checked)}
                />
                <Label htmlFor="is_featured">Featured</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* What You'll Learn */}
        <Card>
          <CardHeader>
            <CardTitle>What You'll Learn</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={learningInput}
                onChange={(e) => setLearningInput(e.target.value)}
                placeholder="Add a learning objective"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddLearning())}
              />
              <Button type="button" onClick={handleAddLearning}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              {(formData.what_you_will_learn || []).map((item, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
                  <span className="flex-1 text-sm">{item}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => handleRemoveLearning(index)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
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
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={requirementInput}
                onChange={(e) => setRequirementInput(e.target.value)}
                placeholder="Add a requirement"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
              />
              <Button type="button" onClick={handleAddRequirement}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              {(formData.requirements || []).map((item, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
                  <span className="flex-1 text-sm">{item}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => handleRemoveRequirement(index)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tags */}
        <Card>
          <CardHeader>
            <CardTitle>Tags</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Add a tag"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              />
              <Button type="button" onClick={handleAddTag}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(formData.tags || []).map((tag) => (
                <Badge key={tag} variant="secondary" className="gap-1">
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-1 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Course Content (only for editing) */}
        {isEditing && id && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Course Content</CardTitle>
              <Button
                size="sm"
                onClick={() => {
                  setEditingModule({ title: '', description: '' });
                  setModuleDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Module
              </Button>
            </CardHeader>
            <CardContent>
              {modules.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No modules yet. Add your first module to get started.</p>
                </div>
              ) : (
                <Accordion type="multiple" className="space-y-2">
                  {modules.map((module, moduleIndex) => (
                    <AccordionItem key={module.id} value={module.id} className="border rounded-lg">
                      <AccordionTrigger className="px-4 hover:no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <GripVertical className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">
                            Module {moduleIndex + 1}: {module.title}
                          </span>
                          <Badge variant="outline" className="ml-auto mr-4">
                            {module.lessons.length} lessons
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-4">
                        <div className="flex justify-end gap-2 mb-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingModule({
                                id: module.id,
                                title: module.title,
                                description: module.description || '',
                              });
                              setModuleDialogOpen(true);
                            }}
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingLesson({
                                module_id: module.id,
                                title: '',
                                type: 'video',
                                duration: '',
                                content_url: '',
                                description: '',
                                is_preview: false,
                              });
                              setLessonDialogOpen(true);
                            }}
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add Lesson
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive"
                            onClick={() => handleDeleteModule(module.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>

                        {module.lessons.length === 0 ? (
                          <p className="text-sm text-muted-foreground text-center py-4">
                            No lessons in this module yet.
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {module.lessons.map((lesson, lessonIndex) => {
                              const LessonIcon = lessonTypeIcons[lesson.type as keyof typeof lessonTypeIcons] || FileText;
                              return (
                                <div
                                  key={lesson.id}
                                  className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                                >
                                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                                  <LessonIcon className="h-4 w-4 text-muted-foreground" />
                                  <span className="flex-1 text-sm">{lesson.title}</span>
                                  {lesson.is_preview && (
                                    <Badge variant="secondary" className="text-xs">Preview</Badge>
                                  )}
                                  <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-6 w-6"
                                    onClick={() => {
                                      setEditingLesson({
                                        id: lesson.id,
                                        module_id: module.id,
                                        title: lesson.title,
                                        type: lesson.type as any,
                                        duration: lesson.duration || '',
                                        content_url: lesson.content_url || '',
                                        description: lesson.description || '',
                                        is_preview: lesson.is_preview || false,
                                      });
                                      setLessonDialogOpen(true);
                                    }}
                                  >
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-6 w-6 text-destructive"
                                    onClick={() => handleDeleteLesson(lesson.id)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Module Dialog */}
      <Dialog open={moduleDialogOpen} onOpenChange={setModuleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingModule?.id ? 'Edit Module' : 'Add Module'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Module Title *</Label>
              <Input
                value={editingModule?.title || ''}
                onChange={(e) => setEditingModule(prev => prev ? { ...prev, title: e.target.value } : null)}
                placeholder="Enter module title"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={editingModule?.description || ''}
                onChange={(e) => setEditingModule(prev => prev ? { ...prev, description: e.target.value } : null)}
                placeholder="Brief description of this module"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModuleDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveModule} disabled={moduleLoading}>
              {moduleLoading ? 'Saving...' : 'Save Module'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Lesson Dialog */}
      <Dialog open={lessonDialogOpen} onOpenChange={setLessonDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingLesson?.id ? 'Edit Lesson' : 'Add Lesson'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Lesson Title *</Label>
              <Input
                value={editingLesson?.title || ''}
                onChange={(e) => setEditingLesson(prev => prev ? { ...prev, title: e.target.value } : null)}
                placeholder="Enter lesson title"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select
                  value={editingLesson?.type || 'video'}
                  onValueChange={(value) => setEditingLesson(prev => prev ? { ...prev, type: value as any } : null)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">Video</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="quiz">Quiz</SelectItem>
                    <SelectItem value="assignment">Assignment</SelectItem>
                    <SelectItem value="reading">Reading</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input
                  value={editingLesson?.duration || ''}
                  onChange={(e) => setEditingLesson(prev => prev ? { ...prev, duration: e.target.value } : null)}
                  placeholder="e.g., 10 min"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Content URL</Label>
              <Input
                value={editingLesson?.content_url || ''}
                onChange={(e) => setEditingLesson(prev => prev ? { ...prev, content_url: e.target.value } : null)}
                placeholder="https://..."
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={editingLesson?.description || ''}
                onChange={(e) => setEditingLesson(prev => prev ? { ...prev, description: e.target.value } : null)}
                placeholder="Lesson description"
                rows={3}
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="is_preview"
                checked={editingLesson?.is_preview || false}
                onCheckedChange={(checked) => setEditingLesson(prev => prev ? { ...prev, is_preview: checked } : null)}
              />
              <Label htmlFor="is_preview">Free Preview</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setLessonDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveLesson} disabled={lessonLoading}>
              {lessonLoading ? 'Saving...' : 'Save Lesson'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Missing import
import { Edit } from 'lucide-react';

export default CourseEditor;
