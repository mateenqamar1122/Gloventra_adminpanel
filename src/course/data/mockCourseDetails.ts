import { CourseDetails, CourseReview, CourseModule, CourseProgress } from '../types/courseDetails';
import { mockCourses } from './mockCourses';

const mockModules: CourseModule[] = [
  {
    id: 'module-1',
    title: 'Getting Started with React',
    description: 'Learn the fundamentals of React and set up your development environment',
    duration: '2 hours',
    order: 1,
    isCompleted: true,
    lessons: [
      {
        id: 'lesson-1-1',
        title: 'What is React?',
        type: 'video',
        duration: '15 min',
        order: 1,
        isCompleted: true,
        url: 'https://example.com/video1.mp4',
        description: 'Introduction to React library and its core concepts'
      },
      {
        id: 'lesson-1-2',
        title: 'Setting up Development Environment',
        type: 'video',
        duration: '25 min',
        order: 2,
        isCompleted: true,
        url: 'https://example.com/video2.mp4'
      },
      {
        id: 'lesson-1-3',
        title: 'Your First React Component',
        type: 'video',
        duration: '30 min',
        order: 3,
        isCompleted: true,
        url: 'https://example.com/video3.mp4'
      },
      {
        id: 'lesson-1-4',
        title: 'React Basics Quiz',
        type: 'quiz',
        duration: '10 min',
        order: 4,
        isCompleted: false
      }
    ]
  },
  {
    id: 'module-2',
    title: 'Components and JSX',
    description: 'Deep dive into React components, props, and JSX syntax',
    duration: '4 hours',
    order: 2,
    isCompleted: false,
    lessons: [
      {
        id: 'lesson-2-1',
        title: 'Understanding JSX',
        type: 'video',
        duration: '35 min',
        order: 1,
        isCompleted: true,
        url: 'https://example.com/video4.mp4'
      },
      {
        id: 'lesson-2-2',
        title: 'Props and Component Communication',
        type: 'video',
        duration: '40 min',
        order: 2,
        isCompleted: false,
        url: 'https://example.com/video5.mp4'
      },
      {
        id: 'lesson-2-3',
        title: 'Conditional Rendering',
        type: 'video',
        duration: '25 min',
        order: 3,
        isCompleted: false,
        url: 'https://example.com/video6.mp4'
      },
      {
        id: 'lesson-2-4',
        title: 'Lists and Keys',
        type: 'video',
        duration: '30 min',
        order: 4,
        isCompleted: false,
        url: 'https://example.com/video7.mp4'
      },
      {
        id: 'lesson-2-5',
        title: 'Component Exercise',
        type: 'assignment',
        duration: '45 min',
        order: 5,
        isCompleted: false
      }
    ]
  },
  {
    id: 'module-3',
    title: 'State and Lifecycle',
    description: 'Master React state management and component lifecycle',
    duration: '5 hours',
    order: 3,
    isCompleted: false,
    lessons: [
      {
        id: 'lesson-3-1',
        title: 'Introduction to State',
        type: 'video',
        duration: '30 min',
        order: 1,
        isCompleted: false,
        url: 'https://example.com/video8.mp4'
      },
      {
        id: 'lesson-3-2',
        title: 'useState Hook',
        type: 'video',
        duration: '45 min',
        order: 2,
        isCompleted: false,
        url: 'https://example.com/video9.mp4'
      },
      {
        id: 'lesson-3-3',
        title: 'useEffect Hook',
        type: 'video',
        duration: '50 min',
        order: 3,
        isCompleted: false,
        url: 'https://example.com/video10.mp4'
      },
      {
        id: 'lesson-3-4',
        title: 'State Management Best Practices',
        type: 'text',
        duration: '20 min',
        order: 4,
        isCompleted: false
      },
      {
        id: 'lesson-3-5',
        title: 'State Management Quiz',
        type: 'quiz',
        duration: '15 min',
        order: 5,
        isCompleted: false
      }
    ]
  },
  {
    id: 'module-4',
    title: 'Advanced React Concepts',
    description: 'Explore advanced patterns and optimization techniques',
    duration: '6 hours',
    order: 4,
    isCompleted: false,
    isLocked: true,
    lessons: [
      {
        id: 'lesson-4-1',
        title: 'Context API',
        type: 'video',
        duration: '40 min',
        order: 1,
        isCompleted: false,
        isLocked: true,
        url: 'https://example.com/video11.mp4'
      },
      {
        id: 'lesson-4-2',
        title: 'Custom Hooks',
        type: 'video',
        duration: '35 min',
        order: 2,
        isCompleted: false,
        isLocked: true,
        url: 'https://example.com/video12.mp4'
      },
      {
        id: 'lesson-4-3',
        title: 'Performance Optimization',
        type: 'video',
        duration: '50 min',
        order: 3,
        isCompleted: false,
        isLocked: true,
        url: 'https://example.com/video13.mp4'
      }
    ]
  }
];

const mockReviews: CourseReview[] = [
  {
    id: 'review-1',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=center',
    rating: 5,
    title: 'Excellent course for beginners!',
    comment: 'This course explained React concepts very clearly. The instructor is knowledgeable and the examples are practical. I went from zero React knowledge to building my first app!',
    createdAt: new Date('2024-11-15'),
    helpfulCount: 24,
    isHelpful: true,
    courseProgress: 100
  },
  {
    id: 'review-2',
    userId: 'user-2',
    userName: 'Mike Chen',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=center',
    rating: 4,
    title: 'Great content, could use more exercises',
    comment: 'Really solid course with good explanations. The video quality is excellent and John is a great instructor. Would love to see more hands-on exercises throughout the modules.',
    createdAt: new Date('2024-11-10'),
    helpfulCount: 18,
    courseProgress: 85
  },
  {
    id: 'review-3',
    userId: 'user-3',
    userName: 'Emma Wilson',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=center',
    rating: 5,
    title: 'Perfect for career change',
    comment: 'I was switching from backend to frontend development and this course was exactly what I needed. The curriculum is well-structured and builds concepts progressively.',
    createdAt: new Date('2024-11-05'),
    helpfulCount: 31,
    courseProgress: 100
  },
  {
    id: 'review-4',
    userId: 'user-4',
    userName: 'David Rodriguez',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center',
    rating: 4,
    title: 'Good value for money',
    comment: 'Comprehensive course that covers all the essentials. The projects are realistic and help reinforce the concepts. Support from the community is also great.',
    createdAt: new Date('2024-10-28'),
    helpfulCount: 12,
    courseProgress: 70
  },
  {
    id: 'review-5',
    userId: 'user-5',
    userName: 'Lisa Anderson',
    userAvatar: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=100&h=100&fit=crop&crop=center',
    rating: 5,
    title: 'Highly recommend!',
    comment: 'Outstanding course! Clear explanations, great examples, and excellent support. This helped me land my first React developer job. Thank you John!',
    createdAt: new Date('2024-10-20'),
    helpfulCount: 45,
    courseProgress: 100
  }
];

export const mockCourseDetails: CourseDetails = {
  ...mockCourses[0], // Use the first course as base
  modules: mockModules,
  reviews: mockReviews,
  totalDuration: '42 hours',
  totalModules: 4,
  totalLessons: 15,
  completionRate: 89,
  certificateAvailable: true,
  prerequisites: [
    'Basic understanding of HTML and CSS',
    'JavaScript fundamentals (variables, functions, arrays)',
    'Familiarity with ES6+ features (arrow functions, destructuring)',
    'Basic command line knowledge'
  ],
  targetAudience: [
    'Developers wanting to learn React',
    'Frontend developers looking to upgrade skills',
    'Students studying web development',
    'Career changers entering tech'
  ],
  courseOutline: 'This comprehensive React course takes you from beginner to advanced level through hands-on projects and real-world examples.',
  learningObjectives: [
    'Build modern React applications from scratch',
    'Master React components, props, and state management',
    'Understand React Hooks and their use cases',
    'Implement routing with React Router',
    'Work with APIs and handle asynchronous operations',
    'Apply React best practices and patterns',
    'Deploy React applications to production',
    'Debug React applications effectively'
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Do I need prior React experience?',
      answer: 'No prior React experience is required. However, you should have a solid understanding of JavaScript fundamentals including ES6+ features.'
    },
    {
      id: 'faq-2',
      question: 'How long will it take to complete this course?',
      answer: 'The course contains 42 hours of content. Most students complete it in 6-8 weeks studying 1-2 hours per day.'
    },
    {
      id: 'faq-3',
      question: 'Will I get a certificate upon completion?',
      answer: 'Yes, you will receive a certificate of completion that you can add to your LinkedIn profile and resume.'
    },
    {
      id: 'faq-4',
      question: 'Is there lifetime access to the course?',
      answer: 'Yes, once you enroll, you have lifetime access to all course materials including future updates.'
    }
  ]
};

export const mockCourseProgress: CourseProgress = {
  courseId: 'course-1',
  completedLessons: ['lesson-1-1', 'lesson-1-2', 'lesson-1-3', 'lesson-2-1'],
  completedModules: ['module-1'],
  currentLesson: 'lesson-2-2',
  progressPercentage: 35,
  timeSpent: 180, // minutes
  lastAccessedAt: new Date('2024-12-01'),
  certificateEarned: false
};
