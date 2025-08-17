import { useEffect } from 'react';
import { socket } from '../utils/socket';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import toast from 'react-hot-toast';

export function useSocket() {
  const user = useAuthStore((state) => state.user);
  const addNotification = useNotificationStore((state) => state.addNotification);

  useEffect(() => {
    if (user) {
      socket.connect();
      socket.emit('authenticate', { userId: user.id });

      socket.on('miss_you_received', (data) => {
        toast.success(`${data.from.username} misses you!`);
        addNotification({
          id: Date.now().toString(),
          type: 'miss_you',
          from: data.from,
          to: user.id,
          createdAt: new Date(),
          read: false,
        });
      });

      return () => {
        socket.disconnect();
        socket.off('miss_you_received');
      };
    }
  }, [user, addNotification]);

  return socket;
}