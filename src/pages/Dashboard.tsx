import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { User, Package, LogOut, ShoppingBag, BookOpen, Award, Store, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useUser } from '@/context/UserContext';

interface Order {
  id: string;
  order_number: string;
  created_at: string;
  total: number;
  status: string;
  currency: string;
}

interface EnrolledCourse {
  id: string;
  course_id: string;
  progress: number;
  status: string;
  course: {
    title: string;
    thumbnail: string;
  };
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { profile, loading: profileLoading } = useUser();
  const [orders, setOrders] = useState<Order[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [isSeller, setIsSeller] = useState(false);
  const [becomingSellerLoading, setBecomingSellerLoading] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Please login to view your dashboard');
        navigate('/login');
        return;
      }

      // Check if user is seller
      const { data: roles } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id);

      const userRoles = roles?.map(r => r.role) || [];
      setIsSeller(userRoles.includes('seller') || userRoles.includes('admin'));
      setCheckingRole(false);

      // Fetch orders
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      if (ordersError) {
        console.error('Error fetching orders:', ordersError);
      } else {
        setOrders(ordersData || []);
      }
      setOrdersLoading(false);

      // Fetch enrolled courses
      const { data: enrollmentsData, error: enrollmentsError } = await supabase
        .from('course_enrollments')
        .select(`
          id,
          course_id,
          progress,
          status,
          courses:course_id (
            title,
            thumbnail
          )
        `)
        .eq('user_id', user.id)
        .order('enrolled_at', { ascending: false })
        .limit(5);

      if (enrollmentsError) {
        console.error('Error fetching enrollments:', enrollmentsError);
      } else {
        const formattedEnrollments = (enrollmentsData || []).map((enrollment: any) => ({
          id: enrollment.id,
          course_id: enrollment.course_id,
          progress: enrollment.progress || 0,
          status: enrollment.status,
          course: {
            title: enrollment.courses?.title || 'Unknown Course',
            thumbnail: enrollment.courses?.thumbnail || '',
          },
        }));
        setEnrolledCourses(formattedEnrollments);
      }
      setCoursesLoading(false);
    };

    fetchData();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('token');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleBecomeSeller = async () => {
    setBecomingSellerLoading(true);
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error('Please login first');
      setBecomingSellerLoading(false);
      return;
    }

    // Check if already a seller
    const { data: existingRole } = await supabase
      .from('user_roles')
      .select('*')
      .eq('user_id', user.id)
      .eq('role', 'seller')
      .single();

    if (existingRole) {
      toast.info('You are already a seller!');
      setIsSeller(true);
      setBecomingSellerLoading(false);
      return;
    }

    // Add seller role
    const { error } = await supabase
      .from('user_roles')
      .insert({
        user_id: user.id,
        role: 'seller'
      });

    if (error) {
      console.error('Error becoming seller:', error);
      toast.error('Failed to upgrade to seller account');
    } else {
      toast.success('Congratulations! You are now a seller!');
      setIsSeller(true);
    }
    
    setBecomingSellerLoading(false);
  };

  const totalSpent = orders.reduce((sum, order) => sum + Number(order.total), 0);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'shipped':
      case 'in transit':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'processing':
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'cancelled':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-foreground">My Dashboard</h1>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="rounded-full"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* User Info */}
          <Card className="p-6 rounded-2xl lg:col-span-1">
            {profileLoading ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Skeleton className="w-16 h-16 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-40" />
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-hero flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
                    {profile?.avatarUrl ? (
                      <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      profile?.name?.charAt(0) || 'U'
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{profile?.name || 'User'}</h2>
                    <p className="text-muted-foreground">{profile?.email || 'No email'}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button variant="outline" className="w-full rounded-full" onClick={() => navigate('/edit-profile')}>
                    <User className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                  
                  {checkingRole ? (
                    <Button variant="outline" className="w-full rounded-full" disabled>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </Button>
                  ) : isSeller ? (
                    <Button variant="default" className="w-full rounded-full" onClick={() => navigate('/admin')}>
                      <Store className="w-4 h-4 mr-2" />
                      Seller Dashboard
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" 
                      onClick={handleBecomeSeller}
                      disabled={becomingSellerLoading}
                    >
                      {becomingSellerLoading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Store className="w-4 h-4 mr-2" />
                      )}
                      {becomingSellerLoading ? 'Processing...' : 'Become a Seller'}
                    </Button>
                  )}
                </div>
              </>
            )}
          </Card>

          {/* Stats */}
          <Card className="p-6 rounded-2xl bg-gradient-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-muted-foreground">Total Orders</h3>
              <ShoppingBag className="w-5 h-5 text-primary" />
            </div>
            {ordersLoading ? (
              <Skeleton className="h-10 w-16" />
            ) : (
              <p className="text-4xl font-bold text-foreground">{orders.length}</p>
            )}
          </Card>

          <Card className="p-6 rounded-2xl bg-gradient-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-muted-foreground">Total Spent</h3>
              <Package className="w-5 h-5 text-accent" />
            </div>
            {ordersLoading ? (
              <Skeleton className="h-10 w-24" />
            ) : (
              <p className="text-4xl font-bold text-foreground">
                ${totalSpent.toFixed(2)}
              </p>
            )}
          </Card>
        </div>

        {/* Enrolled Courses */}
        {enrolledCourses.length > 0 && (
          <Card className="p-6 rounded-2xl mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">My Courses</h2>
              <Button variant="ghost" onClick={() => navigate('/courses')}>
                View All
              </Button>
            </div>
            {coursesLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-20 w-full rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {enrolledCourses.map((enrollment) => (
                  <div
                    key={enrollment.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                    onClick={() => navigate(`/course/${enrollment.course_id}`)}
                  >
                    <div className="w-16 h-12 rounded-lg bg-primary/10 flex items-center justify-center overflow-hidden">
                      {enrollment.course.thumbnail ? (
                        <img src={enrollment.course.thumbnail} alt={enrollment.course.title} className="w-full h-full object-cover" />
                      ) : (
                        <BookOpen className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{enrollment.course.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${enrollment.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">{enrollment.progress}%</span>
                      </div>
                    </div>
                    {enrollment.progress === 100 && (
                      <Award className="w-6 h-6 text-yellow-500" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* Order History */}
        <Card className="p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Order History</h2>
          {ordersLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No orders yet</p>
              <Button variant="outline" className="mt-4" onClick={() => navigate('/products')}>
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  onClick={() => navigate(`/orders`)}
                >
                  <div>
                    <p className="font-semibold text-foreground">Order #{order.order_number}</p>
                    <p className="text-sm text-muted-foreground">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">
                      {order.currency === 'USD' ? '$' : order.currency}{Number(order.total).toFixed(2)}
                    </p>
                    <span
                      className={`text-sm px-3 py-1 rounded-full ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;