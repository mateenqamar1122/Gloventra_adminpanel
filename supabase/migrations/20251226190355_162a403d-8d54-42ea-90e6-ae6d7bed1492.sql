-- Create quizzes table
CREATE TABLE public.quizzes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id UUID REFERENCES public.course_lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  time_limit_minutes INTEGER,
  passing_score INTEGER DEFAULT 70,
  max_attempts INTEGER DEFAULT 3,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create quiz questions table
CREATE TABLE public.quiz_questions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'multiple_choice',
  options JSONB DEFAULT '[]'::jsonb,
  correct_answer JSONB NOT NULL,
  points INTEGER DEFAULT 1,
  explanation TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create quiz attempts table
CREATE TABLE public.quiz_attempts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  answers JSONB DEFAULT '[]'::jsonb,
  score INTEGER,
  passed BOOLEAN DEFAULT false,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Create assignments table
CREATE TABLE public.assignments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id UUID REFERENCES public.course_lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  instructions TEXT,
  due_days INTEGER,
  max_score INTEGER DEFAULT 100,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create assignment submissions table
CREATE TABLE public.assignment_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  assignment_id UUID NOT NULL REFERENCES public.assignments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  submission_url TEXT,
  submission_text TEXT,
  score INTEGER,
  feedback TEXT,
  status TEXT DEFAULT 'pending',
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  graded_at TIMESTAMP WITH TIME ZONE
);

-- Create course resources table
CREATE TABLE public.course_resources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES public.course_lessons(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  resource_type TEXT NOT NULL DEFAULT 'file',
  resource_url TEXT NOT NULL,
  file_size INTEGER,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create certificates table
CREATE TABLE public.certificates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  certificate_number TEXT NOT NULL UNIQUE,
  issued_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  certificate_url TEXT
);

-- Enable RLS on all tables
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

-- Quizzes policies
CREATE POLICY "Anyone can view quizzes of published courses"
ON public.quizzes FOR SELECT
USING (EXISTS (
  SELECT 1 FROM course_lessons cl
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE cl.id = quizzes.lesson_id AND c.is_published = true
));

CREATE POLICY "Instructors can manage their course quizzes"
ON public.quizzes FOR ALL
USING (EXISTS (
  SELECT 1 FROM course_lessons cl
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE cl.id = quizzes.lesson_id AND c.instructor_id = auth.uid()
));

CREATE POLICY "Admins can manage all quizzes"
ON public.quizzes FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Quiz questions policies
CREATE POLICY "Anyone can view questions of published quizzes"
ON public.quiz_questions FOR SELECT
USING (EXISTS (
  SELECT 1 FROM quizzes q
  JOIN course_lessons cl ON cl.id = q.lesson_id
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE q.id = quiz_questions.quiz_id AND c.is_published = true
));

CREATE POLICY "Instructors can manage their quiz questions"
ON public.quiz_questions FOR ALL
USING (EXISTS (
  SELECT 1 FROM quizzes q
  JOIN course_lessons cl ON cl.id = q.lesson_id
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE q.id = quiz_questions.quiz_id AND c.instructor_id = auth.uid()
));

CREATE POLICY "Admins can manage all quiz questions"
ON public.quiz_questions FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Quiz attempts policies
CREATE POLICY "Users can manage their own quiz attempts"
ON public.quiz_attempts FOR ALL
USING (auth.uid() = user_id);

CREATE POLICY "Instructors can view attempts for their courses"
ON public.quiz_attempts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM quizzes q
  JOIN course_lessons cl ON cl.id = q.lesson_id
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE q.id = quiz_attempts.quiz_id AND c.instructor_id = auth.uid()
));

CREATE POLICY "Admins can view all quiz attempts"
ON public.quiz_attempts FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Assignments policies
CREATE POLICY "Anyone can view assignments of published courses"
ON public.assignments FOR SELECT
USING (EXISTS (
  SELECT 1 FROM course_lessons cl
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE cl.id = assignments.lesson_id AND c.is_published = true
));

CREATE POLICY "Instructors can manage their course assignments"
ON public.assignments FOR ALL
USING (EXISTS (
  SELECT 1 FROM course_lessons cl
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE cl.id = assignments.lesson_id AND c.instructor_id = auth.uid()
));

CREATE POLICY "Admins can manage all assignments"
ON public.assignments FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Assignment submissions policies
CREATE POLICY "Users can manage their own submissions"
ON public.assignment_submissions FOR ALL
USING (auth.uid() = user_id);

CREATE POLICY "Instructors can view and grade submissions"
ON public.assignment_submissions FOR ALL
USING (EXISTS (
  SELECT 1 FROM assignments a
  JOIN course_lessons cl ON cl.id = a.lesson_id
  JOIN course_modules cm ON cm.id = cl.module_id
  JOIN courses c ON c.id = cm.course_id
  WHERE a.id = assignment_submissions.assignment_id AND c.instructor_id = auth.uid()
));

CREATE POLICY "Admins can manage all submissions"
ON public.assignment_submissions FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Course resources policies
CREATE POLICY "Anyone can view resources of published courses"
ON public.course_resources FOR SELECT
USING (EXISTS (
  SELECT 1 FROM courses c
  WHERE c.id = course_resources.course_id AND c.is_published = true
));

CREATE POLICY "Instructors can manage their course resources"
ON public.course_resources FOR ALL
USING (EXISTS (
  SELECT 1 FROM courses c
  WHERE c.id = course_resources.course_id AND c.instructor_id = auth.uid()
));

CREATE POLICY "Admins can manage all resources"
ON public.course_resources FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Certificates policies
CREATE POLICY "Users can view their own certificates"
ON public.certificates FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "System can create certificates for completed courses"
ON public.certificates FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage all certificates"
ON public.certificates FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add indexes for better performance
CREATE INDEX idx_quizzes_lesson_id ON public.quizzes(lesson_id);
CREATE INDEX idx_quiz_questions_quiz_id ON public.quiz_questions(quiz_id);
CREATE INDEX idx_quiz_attempts_user_id ON public.quiz_attempts(user_id);
CREATE INDEX idx_quiz_attempts_quiz_id ON public.quiz_attempts(quiz_id);
CREATE INDEX idx_assignments_lesson_id ON public.assignments(lesson_id);
CREATE INDEX idx_assignment_submissions_user_id ON public.assignment_submissions(user_id);
CREATE INDEX idx_assignment_submissions_assignment_id ON public.assignment_submissions(assignment_id);
CREATE INDEX idx_course_resources_course_id ON public.course_resources(course_id);
CREATE INDEX idx_certificates_user_id ON public.certificates(user_id);
CREATE INDEX idx_certificates_course_id ON public.certificates(course_id);