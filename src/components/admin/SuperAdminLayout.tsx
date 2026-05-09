import { ReactNode, useState } from 'react';
import SuperAdminSidebar from './SuperAdminSidebar';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SuperAdminLayoutProps {
  children: ReactNode;
}

const SuperAdminLayout = ({ children }: SuperAdminLayoutProps) => {
  const [maintenanceMode] = useState(false);

  // Removed auth check - allow direct access for development
  // In production, implement proper authentication in App.tsx instead

  return (
    <div className="flex min-h-screen w-full flex-col">
      {/* Maintenance Mode Banner */}
      {maintenanceMode && (
        <div className="bg-yellow-50 border-b border-yellow-200 px-6 py-3 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <p className="text-yellow-800 flex-1">
            <strong>Maintenance Mode Enabled:</strong> Platform is currently in maintenance mode.
          </p>
          <Button size="sm" variant="outline" asChild>
            <a href="/super-admin/settings">Manage</a>
          </Button>
        </div>
      )}

      <div className="flex flex-1">
        <SuperAdminSidebar />
        <main className="flex-1 overflow-x-hidden bg-background">
          {children}
        </main>
      </div>
    </div>
  );
};

export default SuperAdminLayout;

