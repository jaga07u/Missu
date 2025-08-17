import { Bell, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import useStore from '../store/Requests';
export function Navbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const unreadCount = useNotificationStore((state) => state.unreadCount);
  const {readCount,requestmarked}=useStore();
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-indigo-600">
              MissU
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link
              to="/requests"
              className="p-2 text-gray-600 hover:text-indigo-600 relative"
            >
              <UserPlus className="h-6 w-6" onClick={()=>{
                 requestmarked();
              }} />
              {readCount>0 ? (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {readCount}
                </span>
              ) : null}
            </Link>
            
            <Link
              to="/notifications"
              className="p-2 text-gray-600 hover:text-indigo-600 relative"
            >
              <Bell className="h-6 w-6" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {unreadCount}
                </span>
              )}
            </Link>
            
         { user?.avatar ?(
          <>
          <img
              src={user?.avatar}
              alt={user?.username}
              className="h-8 w-8 rounded-full"
            />
          </>
         ):(
          <>
          <h1 className="h-8 w-8 rounded-full bg-green-500 text-center font-bold text-xl">{user?.username[0]}</h1>
          </>
         )  
         }
            
            <button
              onClick={logout}
              className="text-sm text-gray-600 hover:text-indigo-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}