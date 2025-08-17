import { UserPlus,Heart } from 'lucide-react';
// import { useState } from 'react';
import { User } from '../types';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';
import socket from '../utils/socket';
interface RequestUserCardProps {
  user: User;
  isFriend: boolean;
}

export function RequestUserCard({ user, isFriend }: RequestUserCardProps) {
  const currentUser = useAuthStore((state) => state.user);

const handleSendRequest = async () => {
    try {
      // Send the friend request
      const res = await axios.post(
        'http://localhost:3000/api/v1/request/send',
        { receiver_id: user?.id },
        { withCredentials: true }
      );
      console.log('Response:', res.data);
  
      // Emit socket event only if response is successful
      if (res.data) {
        socket.emit('newRequest', { senderId:currentUser?.id, receiverId: user?.id, user: currentUser});
        console.log('Friend request sent to:', user.id);
      } else {
        console.error('Error in response:', res.data.message);
      }
    } catch (error) {
      console.error('Error sending request:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center space-x-4">
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={user.username}
            className="h-12 w-12 rounded-full"
          />
        ) : (
          <h1
            className={`h-12 w-12 rounded-full bg-gray-500 text-center font-bold text-3xl`}
          >
            {user.username[0]}
          </h1>
        )}

        <div>
          <h3 className="text-lg font-semibold">{user.username}</h3>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>

      {!isFriend ?(
        <button
          onClick={handleSendRequest}
          className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2"
        >
          <UserPlus className="h-5 w-5" />
          <span>Add Friend</span>
        </button>
      ):
      (
        <button
        className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2"
      >
        <Heart className="h-5 w-5" />
        <span>Friends</span>
      </button>
      )
      }
    </div>
  );
}

export default RequestUserCard;
