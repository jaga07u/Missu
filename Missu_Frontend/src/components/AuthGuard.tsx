import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';


export function AuthGuard({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthenticate = useAuthStore((state) => state.user);
  // Replace 'authToken' with the actual cookie key you're using.
   
  if (!isAuthenticated && !isAuthenticate ) {
    return <Navigate to="/login" replace />;
  }
   else{
     return <Navigate to="/" replace />;
   }

  return <>{children}</>;
}
