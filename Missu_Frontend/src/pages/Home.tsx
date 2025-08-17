import { useEffect, useState } from 'react';
import { UserCard } from '../components/UserCard';
import { SearchBar } from '../components/SearchBar';
import { User } from '../types';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import socket from '../utils/socket';
import axios from 'axios';
import RequestUserCard from '../components/RequestUserCard';
import useStore from '../store/Requests';
import { useNotificationStore } from '../store/notificationStore';
import useGStore from '../store/Glowing';
export function Home() {
  const [friends, setFriends] = useState<User[]>([]);
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const { pendingRequests, setPendingRequest, setReadCount} = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const currentUser = useAuthStore((state) => state.user);
  const {notifications,addNotifications}=useNotificationStore();
  const {glowingSenders,addGlowingSender,removeGlowingSender,clearGlowingSenders}=useGStore();
 // const { notifications,addNotification, setNotifications, markAsRead } = useNotificationStore();
 const getNotifications=async()=>{
         const res= await axios.get("http://localhost:3000/api/v1/notification",{withCredentials:true});
         addNotifications(res.data?.unreadNotifications,res.data?.unreadNotifications?.length);
         res.data?.unreadNotifications.map((data:any)=>addGlowingSender(data.from));
 }
   const getFriends=async()=>{
    const res=await axios.get("http://localhost:3000/api/v1/user/getuser",{withCredentials:true});
    setFriends((prevF:User[])=>[...prevF,...res.data]);
    console.log(res.data);
   }
   const getRequest = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/v1/request", {
        withCredentials: true,
      });
      console.log(res.data);
      setReadCount(res.data?.length)
      const data: User[] = res.data;
      if (data?.length > 0) {
        setPendingRequest((prev: User[]) => {
          // Collect existing IDs from the current state
          const existingIds = new Set(prev.map((user: User) => user.id));
      
          // Filter out users from the new data that already exist in the current state
          const newUsers = data.filter((user: User) => !existingIds.has(user.id));
      
          // Return the updated state by appending only new users
          return [...prev, ...newUsers];
        });
      }
    } catch (error: any) {
      console.error("Error fetching requests:", error);
      toast.error("Failed to load pending requests.");
    }
  };
  useEffect(() => {
   
       getFriends();
       getRequest();
       getNotifications();
    // Simulate fetching friend
    // const handleNewRequest = (data:any) => {
    //   console.log('New request received:', data.data);
    //  // const user=data.data;
    //  AddPendingRequest((prev: User[]) => {
    //     // Collect existing IDs from the current state
    //     const existingIds = new Set(prev.map((user: User) => user.id));
    
    //  //   Filter out users from the new data that already exist in the current state
    //    const newUsers = prev.filter((user: User) => !existingIds.has(user.id));
    
    //     // Return the updated state by appending only new users
    //     return [...prev,...newUsers];
    //   });

    // };
  
    // socket.on('requestNotification', handleNewRequest);
    // setFriends([
    //   {
    //     id: 2,
    //     username: 'Sarah Wilson',
    //     email: 'sarah@example.com',
    //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    //   },
    //   {
    //     id: 3,
    //     username: 'Michael Chen',
    //     email: 'michael@example.com',
    //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
    //   },
    // ]);

    // Simulate fetching all users for search
    // setSearchResults([
    //   {
    //     id: 4,
    //     username: 'Emma Thompson',
    //     email: 'emma@example.com',
    //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',

    //   },
    //   {
    //     id: 5,
    //     username: 'James Wilson',
    //     email: 'james@example.com',
    //     avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
    //   },
    // ]);
    // return () => {
    //   socket.off('requestNotification', handleNewRequest);
    // };
  }, []);
 console.log(notifications);
  
  const handleMissYou = (userId: number,username:string) => {
 //console.log(socket);
      socket.emit('miss_you', { to:userId, from: currentUser?.id,name:currentUser?.username });
     
   //   toast.success(`Sent a Miss You to ${friend.username}!`);
   toast.success("Send successfull");
   // }
  };

  const handleSearch = async(query: string) => {
    const res= await axios.get(`http://localhost:3000/api/v1/search?query=${query}`,{withCredentials:true});
  //  console.log(res.data);
    setSearchResults(res.data)
    setSearchQuery(query);
  };

  const filteredUsers = searchQuery
    ? searchResults.filter(
        (user) =>
          user.username.toLowerCase().includes(searchQuery.toLowerCase()) &&
          user.id !== currentUser?.id &&
          !friends.some((friend) => friend.id === user.id)
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SearchBar onSearch={handleSearch} />

      {searchQuery && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((user) => (
              <RequestUserCard
                key={user.id}
                user={user}
                isFriend={user.isFriend || false}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Friends</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {friends.map((friend) => (
            <UserCard
              key={friend.id}
              user={friend}
              onMissYou={handleMissYou}
              isFriend={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
}