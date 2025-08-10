import React, { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  redirectTo = '/dashboard' 
}) => {
  const { user, loading, session } = useAuth();
  const [authStatus, setAuthStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');

  useEffect(() => {
    console.log('[ProtectedRoute] Auth state changed:', { 
      user: !!user, 
      loading, 
      session: !!session,
      authStatus 
    });

    // Only proceed with authentication check after the initial loading is complete
    if (!loading) {
      console.log('[ProtectedRoute] Initial auth check complete, evaluating authentication status');
      
      // Check if we have a valid user and session
      if (user && session) {
        console.log('[ProtectedRoute] User authenticated, setting status to authenticated');
        setAuthStatus('authenticated');
      } else {
        console.log('[ProtectedRoute] No valid user or session, setting status to unauthenticated');
        setAuthStatus('unauthenticated');
      }
    }
  }, [loading, user, session, authStatus]);

  // 1. While checking, show a loading indicator. THIS IS THE KEY FIX.
  if (authStatus === 'loading') {
    console.log('[ProtectedRoute] Still checking auth, showing loading state');
    return (
      <div className="min-h-screen bg-[#040715] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#4F46E5] mx-auto mb-4" />
          <p className="text-[#F9FAFB]/60">Verifying authentication...</p>
          <p className="text-xs text-[#F9FAFB]/40 mt-2">Please wait while we check your session</p>
        </div>
      </div>
    );
  }

  // 2. After checking, if authenticated, show the requested page.
  //    The <Outlet /> component renders the child route element (e.g., <Compose />).
  if (authStatus === 'authenticated') {
    console.log('[ProtectedRoute] User authenticated, rendering protected content');
    return <Outlet />;
  }

  // 3. If not authenticated, redirect to the dashboard.
  console.log('[ProtectedRoute] User not authenticated, redirecting to:', redirectTo);
  return <Navigate to={redirectTo} replace />;
};

export default ProtectedRoute;
