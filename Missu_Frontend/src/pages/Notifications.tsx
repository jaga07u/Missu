//import { useEffect } from 'react';
import { useNotificationStore } from '../store/notificationStore';
//import { useAuthStore } from '../store/authStore';
import { Heart, UserPlus } from 'lucide-react';
import axios from 'axios';
//import socket from '../utils/socket'; // Adjust the path to your socket instance

export function Notifications() {
   const { notifications, markAsRead } = useNotificationStore();
 // const currentUser = useAuthStore((state) => state.user);
  
  const handleNotificationClick = async(notificationId: string) => {
    const res=await axios.put("http://localhost:3000/api/v1/notification/read",{},{withCredentials:true});
    console.log(res.data);
    markAsRead(notificationId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Notifications</h1>
      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            onClick={() => handleNotificationClick(notification.id)}
            className={`bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 cursor-pointer transition-colors ${
              !notification.read ? 'bg-indigo-50' : ''
            }`}
          >
            {notification?.type?.trim() === 'miss_you' ? (
              <Heart className="h-8 w-8 text-pink-500" />
            ) : (
              <UserPlus className="h-8 w-8 text-indigo-500" />
            )}
            <div>
              <p className="text-gray-900">
                <span className="font-semibold">{notification?.username || notification.from}</span>{' '}
                {notification?.type?.trim() === 'miss_you'?.trim() ? 'misses you!' : 'Friend request Accepted'}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(notification.createdAt).toLocaleDateString()}
              </p>
            </div>
            {!notification.read && (
              <span className="w-2 h-2 bg-indigo-500 rounded-full ml-auto" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
