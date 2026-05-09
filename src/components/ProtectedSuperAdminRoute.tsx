import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedSuperAdminRouteProps {
  children: ReactNode;
}

const ProtectedSuperAdminRoute = ({ children }: ProtectedSuperAdminRouteProps) => {
  // Check if super admin token exists in localStorage
  const superAdminToken = localStorage.getItem('superAdminToken');
  const superAdminEmail = localStorage.getItem('superAdminEmail');

  if (!superAdminToken || !superAdminEmail) {
    // Redirect to super admin login if not authenticated
    return <Navigate to="/super-admin-login" replace />;
  }

  // Optional: Check token expiration (24 hour session)
  const loginTime = localStorage.getItem('superAdminLoginTime');
  if (loginTime) {
    const loginDate = new Date(loginTime).getTime();
    const currentTime = new Date().getTime();
    const twentyFourHours = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

    if (currentTime - loginDate > twentyFourHours) {
      // Session expired
      localStorage.removeItem('superAdminToken');
      localStorage.removeItem('superAdminEmail');
      localStorage.removeItem('superAdminLoginTime');
      return <Navigate to="/super-admin-login" replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedSuperAdminRoute;

