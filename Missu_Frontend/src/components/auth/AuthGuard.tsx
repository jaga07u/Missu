import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { isPublicRoute } from '../../utils/routes';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading,user } = useAuthStore();
  const location = useLocation();
 
    
  // Show a loading indicator while authentication state is being resolved
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Redirect unauthenticated users trying to access private routes
  if ((!isAuthenticated || !user) && !isPublicRoute(location.pathname)) {
   // console.log(user);
    return <Navigate to="/login" replace />;
  }

  // Redirect authenticated users trying to access public routes
  if ((isAuthenticated || user) && isPublicRoute(location.pathname)) {
    return <Navigate to="/" replace />;
  }

  // Render the protected children for authenticated users
  return <>{children}</>;
}
