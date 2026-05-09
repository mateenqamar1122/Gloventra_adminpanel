import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

// Types
export type UserRole = 'super_admin' | 'admin' | 'seller' | 'buyer' | 'teacher';
export type FeatureKey = 'marketplace' | 'courses' | 'ai_tools' | 'payments' | 'community' | 'jobs' | 'mentorship' | 'analytics';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isVerified: boolean;
  isSuspended: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface SystemSettings {
  maintenanceMode: boolean;
  features: {
    [key in FeatureKey]: boolean;
  };
  paymentSettings: {
    enabled: boolean;
    currencies: string[];
    defaultCurrency: string;
  };
  regionalSettings: {
    regions: string[];
    restrictedRegions: string[];
  };
  emailNotifications: boolean;
  smsNotifications: boolean;
  twoFactorRequired: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  gradeLevel: 'primary' | 'middle' | 'high' | 'teacher';
  isEnabled: boolean;
  createdBy: string;
  createdAt: string;
  studentProgress?: number;
}

export interface AnalyticsData {
  totalUsers: number;
  activeSellers: number;
  totalOrders: number;
  totalRevenue: number;
  courseParticipants: number;
  aiToolUsage: number;
  usersByRole: {
    buyers: number;
    sellers: number;
    teachers: number;
    admins: number;
  };
  salesTrend: Array<{
    date: string;
    sales: number;
    orders: number;
  }>;
}

export interface SellerVerification {
  id: string;
  userId: string;
  businessName: string;
  documentUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  verifiedAt?: string;
  notes?: string;
}

interface SuperAdminContextType {
  // User Management
  users: User[];
  fetchUsers: (filters?: { role?: UserRole; suspended?: boolean }) => Promise<void>;
  approveUser: (userId: string, role: UserRole) => Promise<void>;
  suspendUser: (userId: string, reason: string) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
  resetUserPassword: (userId: string) => Promise<{ newPassword: string }>;

  // Seller Verification
  sellerVerifications: SellerVerification[];
  fetchSellerVerifications: (status?: 'pending' | 'approved' | 'rejected') => Promise<void>;
  approveSeller: (verificationId: string, notes?: string) => Promise<void>;
  rejectSeller: (verificationId: string, reason: string) => Promise<void>;

  // System Settings
  settings: SystemSettings | null;
  updateSettings: (updates: Partial<SystemSettings>) => Promise<void>;
  toggleFeature: (feature: FeatureKey, enabled: boolean) => Promise<void>;
  toggleMaintenanceMode: (enabled: boolean) => Promise<void>;

  // Course Management
  courses: Course[];
  fetchCourses: () => Promise<void>;
  addCourse: (courseData: Partial<Course>) => Promise<void>;
  updateCourse: (courseId: string, updates: Partial<Course>) => Promise<void>;
  deleteCourse: (courseId: string) => Promise<void>;
  enableCourse: (courseId: string) => Promise<void>;
  disableCourse: (courseId: string) => Promise<void>;

  // Analytics
  analytics: AnalyticsData | null;
  fetchAnalytics: () => Promise<void>;

  // Loading states
  loading: boolean;
  error: string | null;
}

const SuperAdminContext = createContext<SuperAdminContextType | undefined>(undefined);

export const SuperAdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [sellerVerifications, setSellerVerifications] = useState<SellerVerification[]>([]);
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // User Management Functions
  const fetchUsers = async (filters?: { role?: UserRole; suspended?: boolean }) => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase.from('users').select('*');

      if (filters?.role) {
        query = query.eq('role', filters.role);
      }
      if (filters?.suspended !== undefined) {
        query = query.eq('is_suspended', filters.suspended);
      }

      const { data, error: err } = await query;
      if (err) throw err;

      setUsers((data || []).map(u => ({
        id: u.id,
        email: u.email,
        name: u.name || 'N/A',
        role: u.role || 'buyer',
        isVerified: u.is_verified || false,
        isSuspended: u.is_suspended || false,
        createdAt: u.created_at,
        lastLogin: u.last_login,
      })));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch users';
      setError(message);
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const approveUser = async (userId: string, role: UserRole) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('users')
        .update({ role, is_verified: true })
        .eq('id', userId);

      if (err) throw err;

      // Refresh users list
      await fetchUsers();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to approve user';
      setError(message);
      console.error('Error approving user:', err);
    } finally {
      setLoading(false);
    }
  };

  const suspendUser = async (userId: string, reason: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('users')
        .update({ is_suspended: true, suspension_reason: reason })
        .eq('id', userId);

      if (err) throw err;

      await fetchUsers();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to suspend user';
      setError(message);
      console.error('Error suspending user:', err);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('users')
        .delete()
        .eq('id', userId);

      if (err) throw err;

      await fetchUsers();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete user';
      setError(message);
      console.error('Error deleting user:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetUserPassword = async (userId: string): Promise<{ newPassword: string }> => {
    setLoading(true);
    setError(null);
    try {
      const tempPassword = Math.random().toString(36).slice(-10);

      // In a real implementation, you'd hash this and send via email
      const { error: err } = await supabase
        .from('users')
        .update({ password_reset_token: tempPassword })
        .eq('id', userId);

      if (err) throw err;

      return { newPassword: tempPassword };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to reset password';
      setError(message);
      console.error('Error resetting password:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Seller Verification Functions
  const fetchSellerVerifications = async (status?: 'pending' | 'approved' | 'rejected') => {
    setLoading(true);
    setError(null);
    try {
      // Mock seller verifications for development
      const mockVerifications: SellerVerification[] = [
        {
          id: '1',
          userId: 'user-1',
          businessName: 'Tech Store Inc',
          documentUrl: 'https://example.com/doc1.pdf',
          status: 'pending',
          submittedAt: '2024-03-01',
          notes: 'Under review',
        },
        {
          id: '2',
          userId: 'user-2',
          businessName: 'Fashion World',
          documentUrl: 'https://example.com/doc2.pdf',
          status: 'approved',
          submittedAt: '2024-02-15',
          verifiedAt: '2024-02-20',
          notes: 'Documents verified',
        },
        {
          id: '3',
          userId: 'user-3',
          businessName: 'Rejected Store',
          documentUrl: 'https://example.com/doc3.pdf',
          status: 'rejected',
          submittedAt: '2024-02-01',
          verifiedAt: '2024-02-05',
          notes: 'Invalid documentation',
        },
      ];

      let filtered = mockVerifications;
      if (status) {
        filtered = filtered.filter(v => v.status === status);
      }

      setSellerVerifications(filtered);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch seller verifications';
      setError(message);
      console.error('Error fetching seller verifications:', err);
    } finally {
      setLoading(false);
    }
  };

  const approveSeller = async (verificationId: string, notes?: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('seller_verifications')
        .update({
          status: 'approved',
          verified_at: new Date().toISOString(),
          notes
        })
        .eq('id', verificationId);

      if (err) throw err;

      await fetchSellerVerifications();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to approve seller';
      setError(message);
      console.error('Error approving seller:', err);
    } finally {
      setLoading(false);
    }
  };

  const rejectSeller = async (verificationId: string, reason: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('seller_verifications')
        .update({
          status: 'rejected',
          notes: reason
        })
        .eq('id', verificationId);

      if (err) throw err;

      await fetchSellerVerifications();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to reject seller';
      setError(message);
      console.error('Error rejecting seller:', err);
    } finally {
      setLoading(false);
    }
  };

  // System Settings Functions
  const updateSettings = async (updates: Partial<SystemSettings>) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('system_settings')
        .update({ settings: { ...settings, ...updates } })
        .eq('id', 'main');

      if (err) throw err;

      setSettings(prev => prev ? { ...prev, ...updates } : null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update settings';
      setError(message);
      console.error('Error updating settings:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFeature = async (feature: FeatureKey, enabled: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const newSettings = settings ? {
        ...settings,
        features: {
          ...settings.features,
          [feature]: enabled
        }
      } : null;

      if (newSettings) {
        const { error: err } = await supabase
          .from('system_settings')
          .update({ settings: newSettings })
          .eq('id', 'main');

        if (err) throw err;
        setSettings(newSettings);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to toggle feature';
      setError(message);
      console.error('Error toggling feature:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleMaintenanceMode = async (enabled: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const newSettings = settings ? {
        ...settings,
        maintenanceMode: enabled
      } : null;

      if (newSettings) {
        const { error: err } = await supabase
          .from('system_settings')
          .update({ settings: newSettings })
          .eq('id', 'main');

        if (err) throw err;
        setSettings(newSettings);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to toggle maintenance mode';
      setError(message);
      console.error('Error toggling maintenance mode:', err);
    } finally {
      setLoading(false);
    }
  };

  // Course Management Functions
  const fetchCourses = async () => {
    setLoading(true);
    setError(null);
    try {
      // Mock courses data for development
      const mockCourses: Course[] = [
        {
          id: '1',
          title: 'Introduction to React',
          description: 'Learn the basics of React development',
          gradeLevel: 'high',
          isEnabled: true,
          createdBy: 'admin',
          createdAt: '2024-01-15',
          studentProgress: 75,
        },
        {
          id: '2',
          title: 'Web Design Fundamentals',
          description: 'Master the fundamentals of web design',
          gradeLevel: 'middle',
          isEnabled: true,
          createdBy: 'admin',
          createdAt: '2024-02-01',
          studentProgress: 60,
        },
        {
          id: '3',
          title: 'Advanced JavaScript',
          description: 'Deep dive into JavaScript concepts',
          gradeLevel: 'high',
          isEnabled: false,
          createdBy: 'admin',
          createdAt: '2024-02-10',
          studentProgress: 45,
        },
      ];

      setCourses(mockCourses);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch courses';
      setError(message);
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const addCourse = async (courseData: Partial<Course>) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('courses')
        .insert([{
          title: courseData.title,
          description: courseData.description,
          grade_level: courseData.gradeLevel,
          is_enabled: courseData.isEnabled ?? true,
          created_by: courseData.createdBy,
        }]);

      if (err) throw err;

      await fetchCourses();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add course';
      setError(message);
      console.error('Error adding course:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateCourse = async (courseId: string, updates: Partial<Course>) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('courses')
        .update({
          title: updates.title,
          description: updates.description,
          grade_level: updates.gradeLevel,
          is_enabled: updates.isEnabled,
        })
        .eq('id', courseId);

      if (err) throw err;

      await fetchCourses();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update course';
      setError(message);
      console.error('Error updating course:', err);
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (courseId: string) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('courses')
        .delete()
        .eq('id', courseId);

      if (err) throw err;

      await fetchCourses();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete course';
      setError(message);
      console.error('Error deleting course:', err);
    } finally {
      setLoading(false);
    }
  };

  const enableCourse = async (courseId: string) => {
    await updateCourse(courseId, { isEnabled: true });
  };

  const disableCourse = async (courseId: string) => {
    await updateCourse(courseId, { isEnabled: false });
  };

  // Analytics Functions
  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch various analytics data with error handling
      let usersData = [];
      let ordersData = [];
      let coursesData = [];

      try {
        const usersResponse = await supabase
          .from('users')
          .select('role')
          .eq('is_suspended', false);
        usersData = usersResponse.data || [];
      } catch (e) {
        console.warn('Failed to fetch users:', e);
        usersData = [];
      }

      try {
        const ordersResponse = await supabase
          .from('orders')
          .select('total_amount');
        ordersData = ordersResponse.data || [];
      } catch (e) {
        console.warn('Failed to fetch orders:', e);
        ordersData = [];
      }

      try {
        const coursesResponse = await supabase
          .from('courses')
          .select('id');
        coursesData = coursesResponse.data || [];
      } catch (e) {
        console.warn('Failed to fetch courses:', e);
        coursesData = [];
      }

      const totalUsers = usersData?.length || 0;
      const activeSellers = usersData?.filter((u: any) => u.role === 'seller').length || 0;
      const teachers = usersData?.filter((u: any) => u.role === 'teacher').length || 0;
      const buyers = usersData?.filter((u: any) => u.role === 'buyer').length || 0;
      const admins = usersData?.filter((u: any) => u.role === 'admin' || u.role === 'super_admin').length || 0;

      const totalOrders = ordersData?.length || 0;
      const totalRevenue = ordersData?.reduce((sum: number, order: any) => sum + (order.total_amount || 0), 0) || 0;
      const courseParticipants = coursesData?.length || 0;

      const analyticsData: AnalyticsData = {
        totalUsers,
        activeSellers,
        totalOrders,
        totalRevenue,
        courseParticipants,
        aiToolUsage: Math.floor(Math.random() * 1000) + 500,
        usersByRole: {
          buyers,
          sellers: activeSellers,
          teachers,
          admins,
        },
        salesTrend: [
          { date: '2024-01-01', sales: 4000, orders: 24 },
          { date: '2024-01-02', sales: 3000, orders: 18 },
          { date: '2024-01-03', sales: 2000, orders: 14 },
          { date: '2024-01-04', sales: 2780, orders: 16 },
          { date: '2024-01-05', sales: 1890, orders: 11 },
          { date: '2024-01-06', sales: 2390, orders: 13 },
          { date: '2024-01-07', sales: 3490, orders: 21 },
        ],
      };

      setAnalytics(analyticsData);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch analytics';
      setError(message);
      console.error('Error fetching analytics:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const value: SuperAdminContextType = {
    users,
    fetchUsers,
    approveUser,
    suspendUser,
    deleteUser,
    resetUserPassword,
    sellerVerifications,
    fetchSellerVerifications,
    approveSeller,
    rejectSeller,
    settings,
    updateSettings,
    toggleFeature,
    toggleMaintenanceMode,
    courses,
    fetchCourses,
    addCourse,
    updateCourse,
    deleteCourse,
    enableCourse,
    disableCourse,
    analytics,
    fetchAnalytics,
    loading,
    error,
  };

  return (
    <SuperAdminContext.Provider value={value}>
      {children}
    </SuperAdminContext.Provider>
  );
};

export const useSuperAdmin = () => {
  const context = useContext(SuperAdminContext);
  if (context === undefined) {
    throw new Error('useSuperAdmin must be used within a SuperAdminProvider');
  }
  return context;
};

