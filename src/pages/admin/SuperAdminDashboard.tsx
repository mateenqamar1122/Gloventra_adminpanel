import { useEffect, useState } from 'react';
import { useSuperAdmin } from '@/context/SuperAdminContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Users,
  ShoppingCart,
  DollarSign,
  BookOpen,
  Zap,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import SuperAdminLayout from '@/components/admin/SuperAdminLayout';

const SuperAdminDashboard = () => {
  const { analytics, fetchAnalytics, loading, error } = useSuperAdmin();
  const [refreshing, setRefreshing] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (hasInitialized) return; // Prevent multiple calls

      setRefreshing(true);
      await fetchAnalytics();
      setRefreshing(false);
      setHasInitialized(true);
    };

    loadData();
  }, []); // Empty dependency array to load only once

  if (loading && !analytics) {
    return (
      <SuperAdminLayout>
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground">Super Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Loading analytics data...</p>
          </div>

          {/* Loading Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="pb-3">
                  <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-8 bg-gray-300 rounded w-20 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SuperAdminLayout>
    );
  }

  const statCards = [
    {
      title: 'Total Users',
      value: analytics?.totalUsers || 0,
      icon: Users,
      change: '+12.5%',
      changeType: 'positive'
    },
    {
      title: 'Active Sellers',
      value: analytics?.activeSellers || 0,
      icon: ShoppingCart,
      change: '+8.2%',
      changeType: 'positive'
    },
    {
      title: 'Total Revenue',
      value: `$${(analytics?.totalRevenue || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
      icon: DollarSign,
      change: '+15.3%',
      changeType: 'positive'
    },
    {
      title: 'AI Tool Usage',
      value: analytics?.aiToolUsage || 0,
      icon: Zap,
      change: '+22.1%',
      changeType: 'positive'
    },
  ];

  return (
    <SuperAdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Super Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Complete platform control and analytics overview</p>
          </div>
          <Button
            onClick={() => {
              setRefreshing(true);
              fetchAnalytics().then(() => setRefreshing(false));
            }}
            disabled={refreshing || loading}
            variant="outline"
          >
            {refreshing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Refresh Data
          </Button>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <p className={`text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    <TrendingUp className="w-3 h-3 inline mr-1" />
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts and Analytics */}
        <Tabs defaultValue="sales" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="sales">Sales Trend</TabsTrigger>
            <TabsTrigger value="users">User Distribution</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="sales">
            <Card>
              <CardHeader>
                <CardTitle>Sales & Orders Trend</CardTitle>
                <CardDescription>
                  Weekly sales performance and order count
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analytics?.salesTrend || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="sales"
                      stroke="#8884d8"
                      name="Sales ($)"
                      strokeWidth={2}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="orders"
                      stroke="#82ca9d"
                      name="Orders"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Distribution by Role</CardTitle>
                <CardDescription>
                  Active users breakdown across different roles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { role: 'Buyers', count: analytics?.usersByRole.buyers || 0, fill: '#8884d8' },
                    { role: 'Sellers', count: analytics?.usersByRole.sellers || 0, fill: '#82ca9d' },
                    { role: 'Teachers', count: analytics?.usersByRole.teachers || 0, fill: '#ffc658' },
                    { role: 'Admins', count: analytics?.usersByRole.admins || 0, fill: '#ff7c7c' },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="role" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Key Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold">{analytics?.totalOrders || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Course Participants</p>
                    <p className="text-2xl font-bold">{analytics?.courseParticipants || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Average Transaction Value</p>
                    <p className="text-2xl font-bold">
                      ${analytics?.totalOrders ?
                        ((analytics.totalRevenue / analytics.totalOrders).toFixed(2)) :
                        '0.00'
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    Platform Health
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm text-muted-foreground">System Load</p>
                      <Badge variant="outline" className="bg-green-50">Normal</Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm text-muted-foreground">Database Performance</p>
                      <Badge variant="outline" className="bg-green-50">Optimal</Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm text-muted-foreground">API Response Time</p>
                      <Badge variant="outline" className="bg-yellow-50">Monitor</Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '62%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Stats */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Fast access to common administrative tasks
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col" asChild>
              <a href="/super-admin/users">
                <Users className="w-6 h-6 mb-2" />
                Manage Users
              </a>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <a href="/super-admin/sellers">
                <ShoppingCart className="w-6 h-6 mb-2" />
                Seller Verification
              </a>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <a href="/super-admin/courses">
                <BookOpen className="w-6 h-6 mb-2" />
                Course Management
              </a>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <a href="/super-admin/settings">
                <Zap className="w-6 h-6 mb-2" />
                System Settings
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </SuperAdminLayout>
  );
};

export default SuperAdminDashboard;

