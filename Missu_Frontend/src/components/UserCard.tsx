import { Heart, UserPlus } from 'lucide-react';
import { useState,useEffect } from 'react';
import { User } from '../types';
import { useAuthStore } from '../store/authStore';
import socket from '../utils/socket';
import axios from "axios"
import useGStore from '../store/Glowing';
interface UserCardProps {
  user: User;
  onMissYou: (userId: number,username:string) => void;
  isFriend: boolean;
}

export function UserCard({ user, onMissYou, isFriend}: UserCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const currentUser = useAuthStore((state) => state.user);
  const {glowingSenders,removeGlowingSender}=useGStore();
  // const senderid=currentUser?.id == 7? 6:7;
  // const userid=currentUser?.id == 7?7:6;
  // useEffect(() => {
   
  // }, []);
  
 
  const randomColorClass = () => {
    const colors = [
      'bg-red-500',
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-pink-500',
      'bg-purple-500',
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div
    onClick={()=>{
      removeGlowingSender(user?.id);
    }}
    className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center space-x-4">
      {/* <div
          key={user.id}
          className={`bg-white rounded-full  p-4 ${
            glowingSender === user.id ? 'glow' : ''
          }`}
        > */}
      {user.avatar ? (
        <>
        <img
          src={user.avatar}
          alt={user.username}
          className={`h-12 w-12 rounded-full ${ glowingSenders.includes(user.id) ? 'glow' : ''}`}
        />
        </>
      ) : <h1  className= {`h-12 w-12 flex justify-center items-center rounded-full ${randomColorClass()} text-center font-bold text-3xl
      ${glowingSenders.includes(user.id) ? 'glow' : ''}
      `} >{user.username[0]}</h1> }
       {/* </div> */}
        <div>
          <h3 className="text-lg font-semibold">{user.username}</h3>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>

      {isFriend ? (
        !showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Heart className="h-5 w-5" />
            <span>Miss You</span>
          </button>
        ) : (
          <div className="mt-4 space-y-2">
            <p className="text-sm text-center">Do you want to let them know you miss them?</p>
            <div className="flex space-x-2">
              <button
               onClick={() => {
                  onMissYou(user.id,user.username);
                  setShowConfirm(false);
                }}
                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
              >
                Yes
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300"
              >
                No
              </button>
            </div>
          </div>
        )
      ) : (
        // <button
        //   onClick={handleSendRequest}
        //   className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2"
        // >
        //   <UserPlus className="h-5 w-5" />
        //   <span>Add Friend</span>
        // </button>
        <>
        </>
      )}
    </div>
  );
} 