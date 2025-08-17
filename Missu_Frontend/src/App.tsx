import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Home } from './pages/Home';
import { Requests } from './pages/Requests';
import { Notifications } from './pages/Notifications';
import { AuthGuard } from './components/auth/AuthGuard';
import { Navbar } from './components/Navbar';
import socket from './utils/socket';
import {useState,useEffect} from "react"
import {User} from './types'
import useStore from './store/Requests';
import { useAuthStore } from './store/authStore';
import { useNotificationStore } from './store/notificationStore';
import toast from 'react-hot-toast';
import useGStore from './store/Glowing';
function App() {
  const [friends, setFriends] = useState<User[]>([]);
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const currentUser = useAuthStore((state:any) => state.user);
  const { notifications,addNotification, setNotifications, markAsRead } = useNotificationStore();
  const {  AddPendingRequest,glowingSender,setGlowingSender } = useStore();
  const {glowingSenders,addGlowingSender,removeGlowingSender,clearGlowingSenders}=useGStore();
  useEffect(() => {
    // // Fetch initial notifications (if needed)
    // // setNotifications([
    // //   {
    // //     id: `${Date.now()}`, // Generate a unique ID
    // //     type: 'miss_you',
    // //     from:'2',
    // //     to:'3',
    // //     createdAt: new Date(),
    // //     read: false,
    // //   },
    // // ]);
    if(Notification.permission == 'default' || Notification.permission=='denied'){
        Notification.requestPermission().then((permission)=>{
           if(permission == 'granted'){
             console.log("Granted");
           }
           else{
            console.log("Not Granted");
           }
        })
    }
    // Listen for "missYouNotification" events
    const handleMissYouNotification = (data:any) => {
      console.log('New Miss You notification received:', data);
      console.log('Received Miss You notification from:', data.senderId);
      // Update notifications state
      addNotification({
        id: `${Date.now()}`, // Generate a unique ID
        type: 'miss_you',
        from: data.name,
        to: data?.to,
        createdAt: new Date(),
        read: false,
      });
      if(Notification.permission === 'granted'){
        new Notification('New Notifcation',{
            body:data.from,
            icon:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUuEFdVCvf1MUokxUTPSAT94x-_833PdlCng&s"
        })
     }
     addGlowingSender(data.senderId); // Add the sender ID to the list
     // Remove glow after 3 seconds
    // setTimeout(() => setGlowingSender(-1), 3000);
    };

    socket.on('missYouNotification', handleMissYouNotification);

    // Cleanup: Remove listener when component unmounts
    return () => {
      socket.off('missYouNotification', handleMissYouNotification);
    };
  }, [setNotifications]);
  useEffect(() => {
    // // Fetch initial notifications (if needed)
    // // setNotifications([
    // //   {
    // //     id: `${Date.now()}`, // Generate a unique ID
    // //     type: 'miss_you',
    // //     from:'2',
    // //     to:'3',
    // //     createdAt: new Date(),
    // //     read: false,
    // //   },
    // // ]);
    if(Notification.permission == 'default' || Notification.permission=='denied'){
        Notification.requestPermission().then((permission)=>{
           if(permission == 'granted'){
             console.log("Granted");
           }
           else{
            console.log("Not Granted");
           }
        })
    }
    // Listen for "missYouNotification" events
    const handleMissYouNotification = (data:any) => {
      console.log('New Miss You notification received:', data);

      // Update notifications state
      addNotification({
        id: `${Date.now()}`, // Generate a unique ID
        type: 'Accepted',
        from: data.acceptedBy,
        to: data.to,
        createdAt: new Date(),
        read: false,
      });
      if(Notification.permission === 'granted'){
        new Notification('New Notifcation',{
            body:data.from,
            icon:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUuEFdVCvf1MUokxUTPSAT94x-_833PdlCng&s"
        })
     }
    };

    socket.on('RequestAccepted', handleMissYouNotification);

    // Cleanup: Remove listener when component unmounts
    return () => {
      socket.off('RequestAccepted', handleMissYouNotification);
    };
  }, [setNotifications]);
  
  
  
  
  useEffect(() => {
    // Simulate fetching friend
    const handleNewRequest = (data:any) => {
      console.log('New request received:', data.data);
     // const user=data.data;
     AddPendingRequest((prev: User[]) => {
        // Collect existing IDs from the current state
        const existingIds = new Set(prev.map((user: User) => user.id));
    
     //   Filter out users from the new data that already exist in the current state
       const newUsers = prev.filter((user: User) => !existingIds.has(user.id));
    
        // Return the updated state by appending only new users
        return [...prev,...newUsers];
      });

    };
  
    socket.on('requestNotification', handleNewRequest);
    setFriends([
      {
        id: 2,
        username: 'Sarah Wilson',
        email: 'sarah@example.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      },
      {
        id: 3,
        username: 'Michael Chen',
        email: 'michael@example.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
      },
    ]);

    // Simulate fetching all users for search
    setSearchResults([
      {
        id: 4,
        username: 'Emma Thompson',
        email: 'emma@example.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',

      },
      {
        id: 5,
        username: 'James Wilson',
        email: 'james@example.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
      },
    ]);
    return () => {
      socket.off('requestNotification', handleNewRequest);
    };
  }, []);
console.log("glowsender"+glowingSender);
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/"
            element={
              <AuthGuard>
                <>
                  <Navbar />
                  <Home />
                </>
              </AuthGuard>
            }
          />
          <Route
            path="/requests"
            element={
              <AuthGuard>
                <>
                  <Navbar />
                  <Requests />
                </>
              </AuthGuard>
            }
          />
          <Route
            path="/notifications"
            element={
              <AuthGuard>
                <>
                  <Navbar />
                  <Notifications />
                </>
              </AuthGuard>
            }
          />
        </Routes>
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;