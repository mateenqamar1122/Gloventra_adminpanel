import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  BookOpen,
  Settings,
  LogOut,
  Package,
  CheckCircle2,
  Zap,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const SuperAdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      path: '/super-admin',
      category: 'Main'
    },
    {
      icon: Users,
      label: 'User Management',
      path: '/super-admin/users',
      category: 'Management'
    },
    {
      icon: CheckCircle2,
      label: 'Seller Verification',
      path: '/super-admin/sellers',
      category: 'Management'
    },
    {
      icon: Package,
      label: 'Products & Marketplace',
      path: '/super-admin/marketplace',
      category: 'Management'
    },
    {
      icon: BookOpen,
      label: 'Course Management',
      path: '/super-admin/courses',
      category: 'Content'
    },
    {
      icon: BarChart3,
      label: 'Analytics & Reports',
      path: '/super-admin/analytics',
      category: 'Insights'
    },
    {
      icon: Zap,
      label: 'System Settings',
      path: '/super-admin/settings',
      category: 'Control'
    },
  ];

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Failed to logout');
      console.error('Logout error:', error);
    }
  };

  const groupedMenuItems = menuItems.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, typeof menuItems>);

  return (
    <aside className="w-72 bg-card border-r border-border min-h-screen flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-border sticky top-0 bg-card z-10">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          Gloventra
        </h2>
        <p className="text-xs text-muted-foreground mt-1 font-semibold">SUPER ADMIN</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        {Object.entries(groupedMenuItems).map(([category, items]) => (
          <div key={category} className="mb-6">
            <p className="text-xs font-semibold text-muted-foreground uppercase px-4 mb-3 tracking-wider">
              {category}
            </p>
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary text-primary-foreground shadow-md font-semibold'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm">{item.label}</span>
                      {isActive && (
                        <div className="ml-auto w-2 h-2 rounded-full bg-primary-foreground"></div>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full justify-start gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
        <p className="text-xs text-muted-foreground text-center mt-4">
          Super Admin Panel v1.0
        </p>
      </div>
    </aside>
  );
};

export default SuperAdminSidebar;

