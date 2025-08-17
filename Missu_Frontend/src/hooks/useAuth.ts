import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { socket } from '../utils/socket';

export function useAuth() {
  const { isAuthenticated, user, isLoading, error } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      socket.connect();
      socket.emit('authenticate', { userId: user.id });

      return () => {
        socket.disconnect();
      };
    }
  }, [isAuthenticated, user]);

  return {
    isAuthenticated,
    user,
    isLoading,
    error,
  };
}