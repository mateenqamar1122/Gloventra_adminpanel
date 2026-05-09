# Course Listing System - Student View

This comprehensive course listing system provides students with a full-featured interface to browse, search, filter, and enroll in courses.

## 🚀 Features

### Course Listing Page (`/courses`)
- **Comprehensive Course Display**: Shows all available courses with rich metadata
- **Advanced Filtering**: Filter by category, level, price range, rating, and duration  
- **Smart Search**: Search across course titles, descriptions, instructors, and tags
- **Multiple View Modes**: Grid and list view options
- **Flexible Sorting**: Sort by newest, price, rating, popularity, and more
- **Pagination**: Efficient pagination for large course catalogs
- **Enrollment Status**: Shows user's enrollment status (Start Course/Continue/Enroll)
- **Featured Courses**: Highlighted popular and bestseller courses
- **Responsive Design**: Works seamlessly on all device sizes

## 📁 File Structure

```
src/course/
├── components/
│   ├── CourseCard.tsx          # Individual course display card
│   ├── CourseList.tsx          # Course listing with pagination
│   └── CourseFilters.tsx       # Advanced filtering sidebar
├── pages/
│   └── Courses.tsx             # Main course listing page
├── types/
│   └── course.ts               # TypeScript interfaces
├── data/
│   └── mockCourses.ts          # Mock data and constants
├── hooks/
│   └── useCourseList.ts        # Course state management hook
└── index.ts                    # Barrel exports
```

## 🧩 Components Overview

### CourseCard
Displays individual course information with:
- Course thumbnail with hover effects
- Title, description, and instructor info
- Star ratings and student count
- Price with discount indicators
- Action buttons based on enrollment status
- Progress indicators for enrolled students

### CourseList  
Manages the course listing display:
- Grid/list view toggle
- Sorting dropdown
- Loading states and skeletons
- Empty state handling
- Advanced pagination with ellipsis
- Results summary

### CourseFilters
Comprehensive filtering sidebar with:
- Category selection
- Level filtering (Beginner/Intermediate/Advanced)
- Price range slider and presets
- Rating filters (4+ stars, 3+ stars, etc.)
- Duration filters
- Collapsible sections
- Active filter indicators
- One-click filter reset

### Courses Page
Main page component that:
- Integrates all sub-components
- Manages global state
- Handles search functionality
- Shows featured courses section
- Provides course enrollment workflow

## 🎯 State Management

The system uses a comprehensive state structure:

```typescript
interface CoursesState {
  courses: Course[];              // All available courses
  filteredCourses: Course[];      // Courses after filtering
  loading: boolean;               // Loading state
  error: string | null;           // Error messages
  userCourseStatuses: UserCourseStatus[]; // User enrollment data
  totalCourses: number;           // Total course count
  currentPage: number;            // Current pagination page
  totalPages: number;             // Total pagination pages
  filters: Partial<CourseFilters>; // Active filters
  searchQuery: string;            // Search term
}
```

### User Course Status
Tracks student progress and enrollment:

```typescript
interface UserCourseStatus {
  courseId: string;
  status: 'not_enrolled' | 'enrolled' | 'in_progress' | 'completed';
  progress: number;               // 0-100 percentage
  enrolledAt?: Date;
  lastAccessedAt?: Date;
  completedAt?: Date;
}
```

## 🔧 Usage Examples

### Basic Implementation

```tsx
import { Courses } from '@/course';

function App() {
  return (
    <div>
      <Courses />
    </div>
  );
}
```

### With Custom Hook

```tsx
import { useCourseList } from '@/course/hooks/useCourseList';
import { CourseList, CourseFilters } from '@/course';

function CustomCoursePage() {
  const { state, actions, computed } = useCourseList({
    initialFilters: { category: 'Web Development' },
    coursesPerPage: 8
  });

  return (
    <div className="flex gap-8">
      <CourseFilters
        filters={state.filters}
        onFiltersChange={actions.setFilters}
        totalCourses={state.totalCourses}
        filteredCount={computed.filteredCourses.length}
        onReset={actions.resetFilters}
      />
      <CourseList
        courses={computed.paginatedCourses}
        userCourseStatuses={state.userCourseStatuses}
        loading={state.loading}
        // ... other props
      />
    </div>
  );
}
```

### Individual Course Card

```tsx
import { CourseCard } from '@/course';

function FeaturedCourse({ course, userStatus }) {
  const handleEnroll = async (courseId) => {
    // Enrollment logic
  };

  return (
    <CourseCard
      course={course}
      userStatus={userStatus}
      onEnroll={handleEnroll}
      onContinue={(id) => navigate(`/courses/${id}`)}
    />
  );
}
```

## 🎨 Styling & Customization

### CSS Classes Used
- **Tailwind CSS**: All components use Tailwind utility classes
- **Custom Animations**: `animate-fade-in` for smooth course loading
- **Responsive Grid**: Automatic grid layouts for different screen sizes
- **Hover Effects**: Scale transforms and shadow changes

### Component Variants
- **ViewMode**: Switch between grid and list layouts
- **Badge Variants**: Different styles for bestseller, popular, level indicators
- **Button States**: Enrollment status-based button variations

## 📊 Mock Data Structure

### Sample Course Object
```typescript
const sampleCourse: Course = {
  id: 'course-1',
  title: 'Complete React Developer Course 2025',
  description: 'Master React.js from beginner to advanced...',
  shortDescription: 'Master React.js with hands-on projects...',
  thumbnail: 'https://example.com/thumbnail.jpg',
  instructor: {
    id: 'instructor-1',
    name: 'John Anderson',
    avatar: 'https://example.com/avatar.jpg',
    rating: 4.8
  },
  category: 'Web Development',
  level: 'Intermediate',
  price: 89.99,
  originalPrice: 199.99,
  duration: '42 hours',
  totalLectures: 156,
  totalStudents: 12450,
  rating: {
    average: 4.7,
    count: 2834,
    breakdown: { 5: 1890, 4: 712, 3: 189, 2: 32, 1: 11 }
  },
  tags: ['React', 'JavaScript', 'Frontend'],
  isPopular: true,
  isBestseller: true,
  // ... other fields
};
```

## 🔍 Search & Filter Features

### Search Functionality
- **Multi-field Search**: Searches across title, description, instructor, category, and tags
- **Real-time Results**: Updates as user types
- **URL Integration**: Search terms reflected in URL parameters
- **Case Insensitive**: Flexible matching

### Filter Options
1. **Category Filter**: Web Development, Data Science, Design, etc.
2. **Level Filter**: Beginner, Intermediate, Advanced
3. **Price Range**: Custom slider + preset ranges (Free, <$50, $50-100, etc.)
4. **Rating Filter**: 4+ stars, 3+ stars, etc.
5. **Duration Filter**: <5 hours, 5-10 hours, 10-20 hours, 20+ hours

### Sorting Options
- Newest First / Oldest First
- Price: Low to High / High to Low  
- Highest Rated
- Most Popular (by student count)
- Title A-Z

## 🎯 User Experience Features

### Loading States
- **Skeleton Loading**: Realistic loading placeholders
- **Progressive Enhancement**: Smooth transitions between states
- **Error Handling**: Graceful error messages and retry options

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Tablet Layout**: Intermediate breakpoints handled
- **Desktop Enhancement**: Rich interactions on larger screens

### Accessibility
- **ARIA Labels**: Screen reader friendly
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Logical tab order
- **Color Contrast**: WCAG compliant color schemes

## 🚀 Performance Optimizations

### Efficient Rendering
- **React.memo**: Memoized components where appropriate
- **useMemo/useCallback**: Optimized expensive calculations
- **Lazy Loading**: Images and components loaded as needed
- **Virtual Scrolling**: For large course lists (can be implemented)

### State Management
- **Debounced Search**: Prevents excessive API calls
- **Client-side Filtering**: Fast filtering without server round-trips
- **Pagination**: Reduces initial load time
- **Caching Strategy**: Reuses filtered results when possible

## 🔧 Integration Guide

### Adding to Existing App
1. Install required dependencies (if not present):
   ```bash
   npm install react react-router-dom lucide-react
   ```

2. Import and use components:
   ```tsx
   import { Courses } from '@/course';
   
   // Add to your router
   <Route path="/courses" element={<Courses />} />
   ```

3. Update your navigation to link to `/courses`

### API Integration
Replace mock data with real API calls in:
- `useCourseList.ts` - Update `fetchCourses()` and `fetchUserStatuses()`
- `Courses.tsx` - Update enrollment and progress tracking functions

### Customization Points
- **Styling**: Update Tailwind classes or add custom CSS
- **Layout**: Modify grid breakpoints and spacing  
- **Filters**: Add/remove filter options based on your data
- **Actions**: Customize enrollment workflow
- **Navigation**: Update routing and page transitions

## 📱 Responsive Breakpoints

- **Mobile**: `< 768px` - Single column, stacked filters
- **Tablet**: `768px - 1024px` - Two column grid, collapsible filters  
- **Desktop**: `> 1024px` - Three column grid, sidebar filters

## 🎉 Future Enhancements

### Potential Additions
- **Wishlist Functionality**: Save courses for later
- **Course Comparison**: Compare multiple courses side-by-side
- **Advanced Search**: Boolean operators, date ranges
- **Recommendation Engine**: Suggest courses based on user behavior
- **Social Features**: Course reviews, ratings, discussions
- **Offline Support**: Cache courses for offline browsing
- **Progressive Web App**: Add to home screen capability

This course listing system provides a solid foundation for a modern e-learning platform with room for extensive customization and enhancement based on specific requirements.
