import { Course, UserCourseStatus } from '../types/course';

export const mockCourses: Course[] = [
  {
    id: 'course-1',
    title: 'Gloventra Business Fundamentals',
    description: 'Master the essentials of running a successful business on the Gloventra platform. Learn seller dashboard navigation, product management, customer service, and growth strategies.',
    shortDescription: 'Learn to build and grow your business using the Gloventra marketplace platform.',
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-1',
      name: 'Sarah Mitchell',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=center',
      rating: 4.9
    },
    category: 'Business & Entrepreneurship',
    level: 'Beginner',
    price: 0,
    originalPrice: 79.99,
    duration: '28 hours',
    totalLectures: 94,
    totalStudents: 8420,
    rating: {
      average: 4.8,
      count: 1634,
      breakdown: { 5: 1290, 4: 245, 3: 67, 2: 22, 1: 10 }
    },
    tags: ['Business', 'Entrepreneurship', 'E-commerce', 'Gloventra'],
    isPopular: true,
    isBestseller: true,
    lastUpdated: new Date('2024-12-01'),
    language: 'English',
    requirements: ['Basic computer skills', 'Interest in starting a business', 'Access to internet'],
    whatYouWillLearn: [
      'Navigate the Gloventra seller dashboard efficiently',
      'Create compelling product listings that convert',
      'Implement effective pricing and inventory strategies',
      'Build customer relationships and handle support',
      'Use marketing tools to grow your business',
      'Understand Gloventra policies and best practices'
    ],
    modules: [
      {
        id: 'module-1',
        title: 'Getting Started on Gloventra',
        lessons: [
          { id: 'lesson-1-1', title: 'Welcome to Gloventra Business Academy', type: 'video' },
          { id: 'lesson-1-2', title: 'Setting Up Your Seller Account', type: 'video' },
          { id: 'lesson-1-3', title: 'Navigating the Seller Dashboard', type: 'video' },
          { id: 'lesson-1-4', title: 'Platform Knowledge Check', type: 'quiz' }
        ]
      },
      {
        id: 'module-2',
        title: 'Product Management Mastery',
        lessons: [
          { id: 'lesson-2-1', title: 'Creating Your First Product Listing', type: 'video' },
          { id: 'lesson-2-2', title: 'Product Photography Best Practices', type: 'video' },
          { id: 'lesson-2-3', title: 'Writing Compelling Product Descriptions', type: 'video' },
          { id: 'lesson-2-4', title: 'Pricing Strategies for Success', type: 'video' },
          { id: 'lesson-2-5', title: 'Create Your Product Listing', type: 'assignment' }
        ]
      },
      {
        id: 'module-3',
        title: 'Customer Service Excellence',
        lessons: [
          { id: 'lesson-3-1', title: 'Building Customer Relationships', type: 'video' },
          { id: 'lesson-3-2', title: 'Handling Customer Inquiries', type: 'video' },
          { id: 'lesson-3-3', title: 'Managing Returns and Refunds', type: 'video' },
          { id: 'lesson-3-4', title: 'Customer Service Scenarios', type: 'quiz' }
        ]
      }
    ],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-01')
  },
  {
    id: 'course-2',
    title: 'E-commerce Entrepreneurship Masterclass',
    description: 'Advanced strategies for scaling your online business beyond Gloventra. Learn multi-channel selling, automation, team building, and advanced marketing techniques.',
    shortDescription: 'Scale your e-commerce business with advanced strategies and multi-platform approaches.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-2',
      name: 'Marcus Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=center',
      rating: 4.9
    },
    category: 'Advanced Business',
    level: 'Advanced',
    price: 0,
    originalPrice: 149.99,
    duration: '52 hours',
    totalLectures: 168,
    totalStudents: 3290,
    rating: {
      average: 4.9,
      count: 892,
      breakdown: { 5: 756, 4: 98, 3: 23, 2: 10, 1: 5 }
    },
    tags: ['Entrepreneurship', 'Scaling', 'Automation', 'Multi-channel'],
    isPopular: true,
    lastUpdated: new Date('2024-11-20'),
    language: 'English',
    requirements: ['Prior e-commerce experience', 'Existing business or strong business foundation', 'Time to implement strategies'],
    whatYouWillLearn: [
      'Scale your business across multiple platforms',
      'Implement automation systems for efficiency',
      'Build and manage remote teams',
      'Advanced marketing and growth strategies',
      'Financial planning and investment strategies',
      'Create systems for sustainable growth'
    ],
    modules: [
      {
        id: 'module-ent-1',
        title: 'Multi-Platform Strategy',
        lessons: [
          { id: 'lesson-ent-1-1', title: 'Beyond Single Platform Thinking', type: 'video' },
          { id: 'lesson-ent-1-2', title: 'Channel Integration Strategies', type: 'video' },
          { id: 'lesson-ent-1-3', title: 'Platform Analysis & Selection', type: 'video' },
          { id: 'lesson-ent-1-4', title: 'Multi-Channel Quiz', type: 'quiz' }
        ]
      },
      {
        id: 'module-ent-2',
        title: 'Business Automation & Systems',
        lessons: [
          { id: 'lesson-ent-2-1', title: 'Automation Tools Overview', type: 'video' },
          { id: 'lesson-ent-2-2', title: 'Setting Up Automated Workflows', type: 'video' },
          { id: 'lesson-ent-2-3', title: 'Inventory Management Systems', type: 'video' },
          { id: 'lesson-ent-2-4', title: 'Build Your Automation Strategy', type: 'assignment' }
        ]
      }
    ],
    createdAt: new Date('2023-08-10'),
    updatedAt: new Date('2024-11-20')
  },
  {
    id: 'course-3',
    title: 'Digital Marketing for Gloventra Sellers',
    description: 'Master digital marketing strategies specifically designed for Gloventra sellers. Learn SEO optimization, social media marketing, paid advertising, and content creation to boost your sales.',
    shortDescription: 'Boost your Gloventra sales with proven digital marketing strategies.',
    thumbnail: 'https://images.unsplash.com/photo-1432888622747-4eb9a8962d83?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-3',
      name: 'Elena Vasquez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=center',
      rating: 4.7
    },
    category: 'Digital Marketing',
    level: 'Intermediate',
    price: 0,
    originalPrice: 99.99,
    duration: '34 hours',
    totalLectures: 112,
    totalStudents: 6840,
    rating: {
      average: 4.7,
      count: 1456,
      breakdown: { 5: 1123, 4: 234, 3: 67, 2: 23, 1: 9 }
    },
    tags: ['Digital Marketing', 'SEO', 'Social Media', 'Advertising'],
    lastUpdated: new Date('2024-11-25'),
    language: 'English',
    requirements: ['Basic understanding of Gloventra platform', 'Active seller account preferred', 'Willingness to implement strategies'],
    whatYouWillLearn: [
      'Optimize product listings for Gloventra search',
      'Create engaging social media campaigns',
      'Run profitable paid advertising campaigns',
      'Build email marketing funnels for repeat customers',
      'Use analytics to measure and improve performance',
      'Create content that converts browsers to buyers'
    ],
    modules: [
      {
        id: 'module-mkt-1',
        title: 'Gloventra SEO Optimization',
        lessons: [
          { id: 'lesson-mkt-1-1', title: 'Understanding Gloventra Search Algorithm', type: 'video' },
          { id: 'lesson-mkt-1-2', title: 'Keyword Research for Products', type: 'video' },
          { id: 'lesson-mkt-1-3', title: 'Optimizing Product Titles and Descriptions', type: 'video' },
          { id: 'lesson-mkt-1-4', title: 'SEO Knowledge Check', type: 'quiz' }
        ]
      },
      {
        id: 'module-mkt-2',
        title: 'Social Media Marketing',
        lessons: [
          { id: 'lesson-mkt-2-1', title: 'Building Your Brand on Social Media', type: 'video' },
          { id: 'lesson-mkt-2-2', title: 'Content Creation Strategies', type: 'video' },
          { id: 'lesson-mkt-2-3', title: 'Influencer Partnerships', type: 'video' },
          { id: 'lesson-mkt-2-4', title: 'Create Your Social Media Campaign', type: 'assignment' }
        ]
      }
    ],
    createdAt: new Date('2023-06-22'),
    updatedAt: new Date('2024-11-25')
  },
  {
    id: 'course-4',
    title: 'Supply Chain Management & Sourcing',
    description: 'Master the art of product sourcing, vendor relationships, inventory management, and logistics optimization for your Gloventra business. Learn to build reliable supply chains that scale.',
    shortDescription: 'Build efficient supply chains and master product sourcing for sustainable growth.',
    thumbnail: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-4',
      name: 'James Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center',
      rating: 4.8
    },
    category: 'Supply Chain & Logistics',
    level: 'Intermediate',
    price: 0,
    originalPrice: 119.99,
    duration: '42 hours',
    totalLectures: 134,
    totalStudents: 4250,
    rating: {
      average: 4.8,
      count: 987,
      breakdown: { 5: 789, 4: 156, 3: 32, 2: 7, 1: 3 }
    },
    tags: ['Supply Chain', 'Sourcing', 'Logistics', 'Inventory'],
    isBestseller: true,
    lastUpdated: new Date('2024-12-01'),
    language: 'English',
    requirements: ['Existing business or strong business plan', 'Understanding of basic business operations', 'Capital for sourcing activities'],
    whatYouWillLearn: [
      'Find and evaluate reliable suppliers worldwide',
      'Negotiate favorable terms and pricing',
      'Implement quality control processes',
      'Optimize inventory management systems',
      'Manage logistics and shipping efficiently',
      'Build resilient supply chain networks'
    ],
    modules: [
      {
        id: 'module-scm-1',
        title: 'Supplier Discovery & Evaluation',
        lessons: [
          { id: 'lesson-scm-1-1', title: 'Global Sourcing Landscape Overview', type: 'video' },
          { id: 'lesson-scm-1-2', title: 'Finding Reliable Suppliers', type: 'video' },
          { id: 'lesson-scm-1-3', title: 'Supplier Evaluation Criteria', type: 'video' },
          { id: 'lesson-scm-1-4', title: 'Due Diligence Process', type: 'video' },
          { id: 'lesson-scm-1-5', title: 'Supplier Assessment Quiz', type: 'quiz' }
        ]
      },
      {
        id: 'module-scm-2',
        title: 'Negotiation & Contract Management',
        lessons: [
          { id: 'lesson-scm-2-1', title: 'Negotiation Strategies for Sourcing', type: 'video' },
          { id: 'lesson-scm-2-2', title: 'Contract Terms and Conditions', type: 'video' },
          { id: 'lesson-scm-2-3', title: 'Payment Terms and Risk Management', type: 'video' },
          { id: 'lesson-scm-2-4', title: 'Develop Your Sourcing Strategy', type: 'assignment' }
        ]
      }
    ],
    createdAt: new Date('2023-09-14'),
    updatedAt: new Date('2024-12-01')
  },
  {
    id: 'course-5',
    title: 'Digital Marketing Mastery',
    description: 'Complete digital marketing course covering SEO, social media, email marketing, and analytics.',
    shortDescription: 'Master digital marketing strategies and grow your online presence.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-5',
      name: 'David Park',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=center',
      rating: 4.7
    },
    category: 'Marketing',
    level: 'Intermediate',
    price: 0,
    originalPrice: 59.99,
    duration: '32 hours',
    totalLectures: 112,
    totalStudents: 9840,
    rating: {
      average: 4.7,
      count: 2156,
      breakdown: { 5: 1398, 4: 567, 3: 145, 2: 32, 1: 14 }
    },
    tags: ['Digital Marketing', 'SEO', 'Social Media', 'Analytics'],
    isPopular: true,
    lastUpdated: new Date('2024-10-10'),
    language: 'English',
    requirements: ['Basic computer skills'],
    whatYouWillLearn: [
      'SEO optimization strategies',
      'Social media marketing',
      'Email marketing campaigns',
      'Analytics and conversion tracking'
    ],
    createdAt: new Date('2023-04-18'),
    updatedAt: new Date('2024-10-10')
  },
  {
    id: 'course-6',
    title: 'Mobile App Development with Flutter',
    description: 'Build cross-platform mobile apps using Flutter and Dart for iOS and Android platforms.',
    shortDescription: 'Create mobile apps for iOS and Android with Flutter.',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-6',
      name: 'Lisa Kumar',
      avatar: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=100&h=100&fit=crop&crop=center',
      rating: 4.8
    },
    category: 'Mobile Development',
    level: 'Intermediate',
    price: 0,
    originalPrice: 94.99,
    duration: '36 hours',
    totalLectures: 124,
    totalStudents: 6780,
    rating: {
      average: 4.8,
      count: 1234,
      breakdown: { 5: 987, 4: 198, 3: 35, 2: 11, 1: 3 }
    },
    tags: ['Flutter', 'Dart', 'Mobile Development', 'Cross-platform'],
    lastUpdated: new Date('2024-11-05'),
    language: 'English',
    requirements: ['Basic programming knowledge', 'Object-oriented programming concepts'],
    whatYouWillLearn: [
      'Flutter framework fundamentals',
      'Dart programming language',
      'UI/UX for mobile apps',
      'App deployment to stores'
    ],
    createdAt: new Date('2023-06-12'),
    updatedAt: new Date('2024-11-05')
  },
  {
    id: 'course-7',
    title: 'Cloud Computing with AWS',
    description: 'Master Amazon Web Services (AWS) cloud computing platform with hands-on labs and real projects.',
    shortDescription: 'Learn AWS cloud computing with hands-on practice.',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-7',
      name: 'Robert Johnson',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=center',
      rating: 4.9
    },
    category: 'Cloud Computing',
    level: 'Advanced',
    price: 0,
    originalPrice: 129.99,
    duration: '45 hours',
    totalLectures: 167,
    totalStudents: 4560,
    rating: {
      average: 4.9,
      count: 876,
      breakdown: { 5: 745, 4: 98, 3: 25, 2: 6, 1: 2 }
    },
    tags: ['AWS', 'Cloud Computing', 'DevOps', 'Infrastructure'],
    isBestseller: true,
    lastUpdated: new Date('2024-11-20'),
    language: 'English',
    requirements: ['Basic networking knowledge', 'Linux command line experience'],
    whatYouWillLearn: [
      'AWS core services (EC2, S3, RDS)',
      'Cloud architecture best practices',
      'Security and compliance',
      'Cost optimization strategies'
    ],
    createdAt: new Date('2023-07-08'),
    updatedAt: new Date('2024-11-20')
  },
  {
    id: 'course-8',
    title: 'Cybersecurity Fundamentals',
    description: 'Learn essential cybersecurity concepts, threat analysis, and security implementation strategies.',
    shortDescription: 'Master cybersecurity fundamentals and protect digital assets.',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop&crop=center',
    instructor: {
      id: 'instructor-8',
      name: 'Alex Martinez',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=center',
      rating: 4.7
    },
    category: 'Cybersecurity',
    level: 'Beginner',
    price: 0,
    originalPrice: 84.99,
    duration: '30 hours',
    totalLectures: 95,
    totalStudents: 5920,
    rating: {
      average: 4.7,
      count: 1089,
      breakdown: { 5: 734, 4: 267, 3: 67, 2: 15, 1: 6 }
    },
    tags: ['Cybersecurity', 'Network Security', 'Ethical Hacking'],
    isPopular: true,
    lastUpdated: new Date('2024-10-30'),
    language: 'English',
    requirements: ['Basic computer knowledge'],
    whatYouWillLearn: [
      'Security fundamentals and principles',
      'Threat identification and analysis',
      'Network security protocols',
      'Incident response procedures'
    ],
    createdAt: new Date('2023-08-25'),
    updatedAt: new Date('2024-10-30')
  }
];

export const mockUserCourseStatuses: UserCourseStatus[] = [
  {
    courseId: 'course-1',
    status: 'in_progress',
    progress: 65,
    enrolledAt: new Date('2024-10-15'),
    lastAccessedAt: new Date('2024-12-01'),
    lastAccessedLesson: 'lesson-2-1'
  },
  {
    courseId: 'course-3',
    status: 'completed',
    progress: 100,
    enrolledAt: new Date('2024-08-20'),
    lastAccessedAt: new Date('2024-11-15'),
    completedAt: new Date('2024-11-15'),
    lastAccessedLesson: 'lesson-mkt-2-4'
  },
  {
    courseId: 'course-4',
    status: 'enrolled',
    progress: 0,
    enrolledAt: new Date('2024-11-30')
  },
  {
    courseId: 'course-2',
    status: 'in_progress',
    progress: 25,
    enrolledAt: new Date('2024-11-10'),
    lastAccessedAt: new Date('2024-12-03'),
    lastAccessedLesson: 'lesson-ent-1-3'
  }
];

export const courseCategories = [
  'All Categories',
  'Business & Entrepreneurship',
  'Advanced Business',
  'Digital Marketing',
  'Supply Chain & Logistics',
  'E-commerce Strategy',
  'Customer Service',
  'Financial Management',
  'Leadership & Management'
];

export const courseLevels = [
  'All Levels',
  'Beginner',
  'Intermediate',
  'Advanced'
];

export const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Free', min: 0, max: 0 },
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: 'Over $200', min: 200, max: Infinity }
];
