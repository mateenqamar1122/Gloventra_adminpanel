import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  PlayCircle,
  Award,
  BarChart3,
  Clock,
  Search,
  Filter,
  LayoutGrid,
  List,
  ChevronDown,
  Star,
  CheckCircle,
  HelpCircle,
  FileText,
  Download,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import {
  useEnrolledCourses,
  useCertificates,
  useAvailableQuizzes,
  useAvailableAssignments,
  useAvailableResources,
  type EnrolledCourse,
  type Certificate,
  type Quiz,
  type Assignment,
  type Resource,
} from '@/course/hooks/useDashboardData';

type ViewMode = 'grid' | 'list';

const CoursesDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Fetch real data
  const { data: enrolledCourses = [], isLoading: loadingCourses } = useEnrolledCourses();
  const { data: certificates = [], isLoading: loadingCertificates } = useCertificates();
  const { data: quizzes = [], isLoading: loadingQuizzes } = useAvailableQuizzes();
  const { data: assignments = [], isLoading: loadingAssignments } = useAvailableAssignments();
  const { data: resources = [], isLoading: loadingResources } = useAvailableResources();

  const loading = loadingCourses || loadingCertificates;

  const handleContinueCourse = (courseId: string) => {
    navigate(`/course/${courseId}`);
  };

  const filteredAndSortedCourses = enrolledCourses
    .filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter =
        filter === 'all' ||
        (filter === 'in_progress' && course.progress > 0 && course.progress < 100) ||
        (filter === 'completed' && course.progress === 100);
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return (b.last_accessed_at?.getTime() || 0) - (a.last_accessed_at?.getTime() || 0);
        case 'title_asc':
          return a.title.localeCompare(b.title);
        case 'title_desc':
          return b.title.localeCompare(a.title);
        case 'progress_asc':
          return a.progress - b.progress;
        case 'progress_desc':
          return b.progress - a.progress;
        default:
          return 0;
      }
    });

  const CourseCardGrid: React.FC<{ course: EnrolledCourse }> = ({ course }) => (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative">
        <Link to={`/course/${course.id}`}>
          <div className="aspect-video bg-muted overflow-hidden">
            <img
              src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop'}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          {course.progress === 100 && (
            <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
              <CheckCircle className="h-4 w-4" />
            </div>
          )}
        </Link>
      </div>
      <CardContent className="p-4">
        <Badge variant="outline" className="mb-2">{course.category}</Badge>
        <h3 className="font-semibold text-lg leading-tight truncate group-hover:text-primary">
          <Link to={`/course/${course.id}`}>{course.title}</Link>
        </h3>
        {course.last_accessed_at && (
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Last accessed: {course.last_accessed_at.toLocaleDateString()}
          </p>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        {course.progress > 0 ? (
          <div className="w-full space-y-2">
            <Progress value={course.progress} className="h-2" />
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">{course.progress}% complete</span>
              <Button size="sm" onClick={() => handleContinueCourse(course.id)}>
                <PlayCircle className="h-4 w-4 mr-2" />
                Continue
              </Button>
            </div>
          </div>
        ) : (
          <Button className="w-full" onClick={() => handleContinueCourse(course.id)}>
            <PlayCircle className="h-4 w-4 mr-2" />
            Start Course
          </Button>
        )}
      </CardFooter>
    </Card>
  );

  const CourseCardList: React.FC<{ course: EnrolledCourse }> = ({ course }) => (
    <Card className="group flex hover:shadow-lg transition-all duration-300">
      <div className="relative w-1/3">
        <Link to={`/course/${course.id}`}>
          <img
            src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop'}
            alt={course.title}
            className="w-full h-full object-cover rounded-l-lg"
          />
          {course.progress === 100 && (
            <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
              <CheckCircle className="h-4 w-4" />
            </div>
          )}
        </Link>
      </div>
      <div className="w-2/3 flex flex-col">
        <CardHeader>
          <Badge variant="outline" className="mb-2 w-fit">{course.category}</Badge>
          <CardTitle className="text-xl group-hover:text-primary">
            <Link to={`/course/${course.id}`}>{course.title}</Link>
          </CardTitle>
          {course.last_accessed_at && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Last accessed: {course.last_accessed_at.toLocaleDateString()}
            </p>
          )}
        </CardHeader>
        <CardContent className="flex-grow" />
        <CardFooter>
          {course.progress > 0 ? (
            <div className="w-full space-y-2">
              <Progress value={course.progress} className="h-2" />
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">{course.progress}% complete</span>
                <Button size="sm" onClick={() => handleContinueCourse(course.id)}>
                  <PlayCircle className="h-4 w-4 mr-2" />
                  Continue
                </Button>
              </div>
            </div>
          ) : (
            <Button className="w-full" onClick={() => handleContinueCourse(course.id)}>
              <PlayCircle className="h-4 w-4 mr-2" />
              Start Course
            </Button>
          )}
        </CardFooter>
      </div>
    </Card>
  );

  const CertificateCard: React.FC<{ certificate: Certificate }> = ({ certificate }) => (
    <Card className="group hover:shadow-lg transition-all duration-300">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="bg-yellow-100 text-yellow-600 p-3 rounded-lg">
            <Award className="h-8 w-8" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl group-hover:text-primary">{certificate.course_title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Certificate #{certificate.certificate_number}
            </p>
            <p className="text-sm text-muted-foreground">
              Issued on: {certificate.issued_at.toLocaleDateString()}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardFooter>
        {certificate.certificate_url ? (
          <Button asChild className="w-full">
            <a href={certificate.certificate_url} target="_blank" rel="noopener noreferrer">
              <Download className="h-4 w-4 mr-2" />
              Download Certificate
            </a>
          </Button>
        ) : (
          <Button variant="outline" className="w-full" disabled>
            Certificate Pending
          </Button>
        )}
      </CardFooter>
    </Card>
  );

  const QuizCard: React.FC<{ quiz: Quiz }> = ({ quiz }) => (
    <Button
      variant="outline"
      className="w-full justify-between text-left h-auto py-3"
      onClick={() => navigate(`/course/${quiz.course_id}/quiz/${quiz.lesson_id}`)}
    >
      <div className="flex items-center gap-2">
        <HelpCircle className={cn("h-4 w-4", quiz.passed ? "text-green-600" : "text-purple-600")} />
        <div>
          <p className="font-medium">{quiz.title}</p>
          <p className="text-xs text-muted-foreground">{quiz.course_title}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {quiz.passed && <Badge variant="default" className="bg-green-500">Passed</Badge>}
        {quiz.best_score !== null && (
          <span className="text-xs text-muted-foreground">Best: {quiz.best_score}%</span>
        )}
      </div>
    </Button>
  );

  const AssignmentCard: React.FC<{ assignment: Assignment }> = ({ assignment }) => (
    <Button
      variant="outline"
      className="w-full justify-between text-left h-auto py-3"
      onClick={() => navigate(`/course/${assignment.course_id}/assignment/${assignment.lesson_id}`)}
    >
      <div className="flex items-center gap-2">
        <FileText className={cn(
          "h-4 w-4",
          assignment.submission_status === 'graded' ? "text-green-600" : "text-orange-600"
        )} />
        <div>
          <p className="font-medium">{assignment.title}</p>
          <p className="text-xs text-muted-foreground">{assignment.course_title}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {assignment.submission_status === 'graded' && (
          <Badge variant="default" className="bg-green-500">
            {assignment.submission_score}/{assignment.max_score}
          </Badge>
        )}
        {assignment.submission_status === 'pending' && (
          <Badge variant="secondary">Pending Review</Badge>
        )}
        {!assignment.submission_status && (
          <Badge variant="outline">Not Submitted</Badge>
        )}
      </div>
    </Button>
  );

  const ResourceCard: React.FC<{ resource: Resource }> = ({ resource }) => (
    <Button
      variant="outline"
      className="w-full justify-between text-left h-auto py-3"
      asChild
    >
      <a href={resource.resource_url} target="_blank" rel="noopener noreferrer">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-blue-600" />
          <div>
            <p className="font-medium">{resource.title}</p>
            <p className="text-xs text-muted-foreground">{resource.course_title}</p>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 text-muted-foreground" />
      </a>
    </Button>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Learning</h1>
          <p className="text-lg text-muted-foreground">
            Continue your learning journey and manage your achievements.
          </p>
        </header>

        <div className="space-y-8">
          {/* Controls */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative w-full md:w-auto md:flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search my courses..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filter
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setFilter('all')}>All</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter('in_progress')}>In Progress</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter('completed')}>Completed</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Sort
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setSortBy('recent')}>Most Recent</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('title_asc')}>Title (A-Z)</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('title_desc')}>Title (Z-A)</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('progress_asc')}>Progress (Low to High)</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('progress_desc')}>Progress (High to Low)</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <div className="flex items-center rounded-md bg-muted p-1">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <LayoutGrid className="h-5 w-5" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* My Courses Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">My Courses ({filteredAndSortedCourses.length})</h2>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <Card key={i}>
                    <div className="aspect-video bg-muted animate-pulse"></div>
                    <CardHeader>
                      <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-3 bg-muted animate-pulse rounded w-1/2"></div>
                    </CardContent>
                    <CardFooter>
                      <div className="h-8 bg-muted animate-pulse rounded w-full"></div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : filteredAndSortedCourses.length > 0 ? (
              <div
                className={cn(
                  'grid gap-6',
                  viewMode === 'grid'
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1'
                )}
              >
                {filteredAndSortedCourses.map(course =>
                  viewMode === 'grid' ? (
                    <CourseCardGrid key={course.id} course={course} />
                  ) : (
                    <CourseCardList key={course.id} course={course} />
                  )
                )}
              </div>
            ) : (
              <div className="text-center py-12 border-2 border-dashed rounded-lg">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-lg font-medium">No courses found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enroll in courses to start your learning journey.
                </p>
                <Button asChild className="mt-4">
                  <Link to="/courses">Explore Courses</Link>
                </Button>
              </div>
            )}
          </section>

          {/* Certificates Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">My Certificates ({certificates.length})</h2>
            {loadingCertificates ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(2)].map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <div className="h-8 bg-muted animate-pulse rounded w-full"></div>
                    </CardHeader>
                    <CardFooter>
                      <div className="h-8 bg-muted animate-pulse rounded w-full"></div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : certificates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certificates.map(cert => (
                  <CertificateCard key={cert.id} certificate={cert} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border-2 border-dashed rounded-lg">
                <Award className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-lg font-medium">No certificates yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Complete a course to earn your first certificate.
                </p>
              </div>
            )}
          </section>

          {/* Quick Access to Interactive Content */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Quick Access</h2>
            {loadingQuizzes || loadingAssignments || loadingResources ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted animate-pulse rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-muted animate-pulse rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Available Quizzes */}
                <Card className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
                        <HelpCircle className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Quizzes ({quizzes.length})</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Test your knowledge
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {quizzes.length > 0 ? (
                        quizzes.map(quiz => <QuizCard key={quiz.id} quiz={quiz} />)
                      ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">
                          No quizzes available yet
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Available Assignments */}
                <Card className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-100 text-orange-600 p-3 rounded-lg">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Assignments ({assignments.length})</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Hands-on practice
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {assignments.length > 0 ? (
                        assignments.map(assignment => (
                          <AssignmentCard key={assignment.id} assignment={assignment} />
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">
                          No assignments available yet
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Resources */}
                <Card className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Resources ({resources.length})</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Course materials
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {resources.length > 0 ? (
                        resources.map(resource => (
                          <ResourceCard key={resource.id} resource={resource} />
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">
                          No resources available yet
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default CoursesDashboard;
