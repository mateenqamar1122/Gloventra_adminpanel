import { useEffect, useState } from 'react';
import { useSuperAdmin, Course } from '@/context/SuperAdminContext';
import SuperAdminLayout from '@/components/admin/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Eye,
  EyeOff,
  Loader2,
  Search,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';
import { Textarea } from '@/components/ui/textarea';

interface CourseForm {
  title: string;
  description: string;
  gradeLevel: 'primary' | 'middle' | 'high' | 'teacher';
}

const SuperAdminCourses = () => {
  const { courses, fetchCourses, addCourse, updateCourse, deleteCourse, enableCourse, disableCourse, loading } = useSuperAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'all' | 'primary' | 'middle' | 'high' | 'teacher'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'enabled' | 'disabled'>('all');
  
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  const [formData, setFormData] = useState<CourseForm>({
    title: '',
    description: '',
    gradeLevel: 'primary',
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || course.gradeLevel === gradeFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'enabled' && course.isEnabled) ||
                         (statusFilter === 'disabled' && !course.isEnabled);
    
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const handleAddCourse = async () => {
    if (!formData.title.trim()) {
      toast.error('Please enter a course title');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Please enter a course description');
      return;
    }

    try {
      await addCourse({
        ...formData,
        isEnabled: true,
        createdBy: 'admin', // In real app, would be current user
      });
      toast.success('Course added successfully');
      setAddDialogOpen(false);
      setFormData({ title: '', description: '', gradeLevel: 'primary' });
    } catch (error) {
      toast.error('Failed to add course');
    }
  };

  const handleUpdateCourse = async () => {
    if (!selectedCourse) return;
    if (!formData.title.trim()) {
      toast.error('Please enter a course title');
      return;
    }

    try {
      await updateCourse(selectedCourse.id, formData);
      toast.success('Course updated successfully');
      setEditDialogOpen(false);
      setSelectedCourse(null);
      setFormData({ title: '', description: '', gradeLevel: 'primary' });
    } catch (error) {
      toast.error('Failed to update course');
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    try {
      await deleteCourse(courseId);
      toast.success('Course deleted successfully');
      setDeleteDialogOpen(false);
    } catch (error) {
      toast.error('Failed to delete course');
    }
  };

  const handleToggleCourseStatus = async (courseId: string, shouldEnable: boolean) => {
    try {
      if (shouldEnable) {
        await enableCourse(courseId);
        toast.success('Course enabled successfully');
      } else {
        await disableCourse(courseId);
        toast.success('Course disabled successfully');
      }
    } catch (error) {
      toast.error('Failed to toggle course status');
    }
  };

  const openEditDialog = (course: Course) => {
    setSelectedCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      gradeLevel: course.gradeLevel,
    });
    setEditDialogOpen(true);
  };

  const getGradeLevelColor = (level: string) => {
    switch (level) {
      case 'primary':
        return 'bg-blue-100 text-blue-800';
      case 'middle':
        return 'bg-green-100 text-green-800';
      case 'high':
        return 'bg-purple-100 text-purple-800';
      case 'teacher':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <SuperAdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Course Management</h1>
            <p className="text-muted-foreground mt-2">
              Manage courses, modules, and learning content
            </p>
          </div>
          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Course
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Course</DialogTitle>
                <DialogDescription>
                  Add a new course to the platform
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium block mb-2">Course Title</label>
                  <Input
                    placeholder="Enter course title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-2">Description</label>
                  <Textarea
                    placeholder="Enter course description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="min-h-24"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-2">Grade Level</label>
                  <Select value={formData.gradeLevel} onValueChange={(value) => 
                    setFormData({ ...formData, gradeLevel: value as any })
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primary">Primary</SelectItem>
                      <SelectItem value="middle">Middle School</SelectItem>
                      <SelectItem value="high">High School</SelectItem>
                      <SelectItem value="teacher">Teacher Training</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddCourse}>
                    Create Course
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Total Courses</p>
                <p className="text-3xl font-bold">{courses.length}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-green-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-green-600 mb-1">Enabled</p>
                <p className="text-3xl font-bold text-green-600">{courses.filter(c => c.isEnabled).length}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-red-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-red-600 mb-1">Disabled</p>
                <p className="text-3xl font-bold text-red-600">{courses.filter(c => !c.isEnabled).length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Grade Filter */}
              <Select value={gradeFilter} onValueChange={(value) => 
                setGradeFilter(value as any)
              }>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by grade level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  <SelectItem value="primary">Primary</SelectItem>
                  <SelectItem value="middle">Middle School</SelectItem>
                  <SelectItem value="high">High School</SelectItem>
                  <SelectItem value="teacher">Teacher Training</SelectItem>
                </SelectContent>
              </Select>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={(value) => 
                setStatusFilter(value as any)
              }>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="enabled">Enabled</SelectItem>
                  <SelectItem value="disabled">Disabled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Courses Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Courses</CardTitle>
                <CardDescription>
                  {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} found
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No courses found matching your filters
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Grade Level</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCourses.map((course) => (
                      <TableRow key={course.id}>
                        <TableCell className="font-medium max-w-xs truncate">
                          {course.title}
                        </TableCell>
                        <TableCell>
                          <Badge className={getGradeLevelColor(course.gradeLevel)}>
                            {course.gradeLevel.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {course.isEnabled ? (
                            <Badge variant="outline" className="gap-1">
                              <CheckCircle2 className="w-3 h-3 text-green-600" />
                              Enabled
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="gap-1">
                              <AlertTriangle className="w-3 h-3 text-yellow-600" />
                              Disabled
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(course.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {course.studentProgress || 0}%
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {/* Toggle Status */}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleToggleCourseStatus(course.id, !course.isEnabled)}
                            >
                              {course.isEnabled ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </Button>

                            {/* Edit */}
                            <Dialog open={editDialogOpen && selectedCourse?.id === course.id} onOpenChange={setEditDialogOpen}>
                              <DialogTrigger asChild>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => openEditDialog(course)}
                                >
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-md">
                                <DialogHeader>
                                  <DialogTitle>Edit Course</DialogTitle>
                                  <DialogDescription>
                                    Update course information
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <label className="text-sm font-medium block mb-2">Course Title</label>
                                    <Input
                                      placeholder="Enter course title"
                                      value={formData.title}
                                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium block mb-2">Description</label>
                                    <Textarea
                                      placeholder="Enter course description"
                                      value={formData.description}
                                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                      className="min-h-24"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium block mb-2">Grade Level</label>
                                    <Select value={formData.gradeLevel} onValueChange={(value) => 
                                      setFormData({ ...formData, gradeLevel: value as any })
                                    }>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="primary">Primary</SelectItem>
                                        <SelectItem value="middle">Middle School</SelectItem>
                                        <SelectItem value="high">High School</SelectItem>
                                        <SelectItem value="teacher">Teacher Training</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="flex gap-2 justify-end">
                                    <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
                                      Cancel
                                    </Button>
                                    <Button onClick={handleUpdateCourse}>
                                      Update Course
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>

                            {/* Delete */}
                            <AlertDialog open={deleteDialogOpen && selectedCourse?.id === course.id} onOpenChange={setDeleteDialogOpen}>
                              <Button
                                size="sm" 
                                variant="destructive"
                                onClick={() => {
                                  setSelectedCourse(course);
                                  setDeleteDialogOpen(true);
                                }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Course?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This will permanently delete the course and all related content.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <div className="flex gap-2 justify-end">
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDeleteCourse(course.id)}
                                    className="bg-red-600 hover:bg-red-700"
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </div>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </SuperAdminLayout>
  );
};

export default SuperAdminCourses;
