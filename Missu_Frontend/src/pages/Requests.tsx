import { useEffect, useState } from "react";
import { User } from "../types";
import { UserPlus, UserMinus, Check } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import useStore from "../store/Requests";

export function Requests() {
  const { pendingRequests, setPendingRequest,setReadCount} = useStore();
  const [sentRequests, setSentRequests] = useState<User[]>([]);
 // requestmarked();
  const getRequest = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/v1/request", {
        withCredentials: true,
      });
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

  // useEffect(() => {
  //   getRequest();
  //   setSentRequests([
  //     {
  //       id: 5,
  //       username: "James Wilson",
  //       email: "james@example.com",
  //       avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
  //     },
  //   ]);
  // }, []);

  const handleAcceptRequest = async (userId: number) => {
    console.log(userId);
    
    try {
        await axios.put(
        `http://localhost:3000/api/v1/request/accept/${userId}`,
        {},
        { withCredentials: true }
      );
      setPendingRequest((prev:User[]) => prev.filter((user:User) => user.id !== userId));
      //socket.emit("Accept",{AcceptId:useId})
      toast.success("Request accepted successfully!");
    } catch (error: any) {
      if (error.response) {
        console.error("Error:", error.response.data);
        toast.error(error.response.data.message || "Failed to accept request.");
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  const handleRejectRequest = (userId: number) => {
    setPendingRequest((prev:any) => prev.filter((user:any) => user.id !== userId));
    toast.success("Request rejected.");
  };
 console.log(pendingRequests);
 
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {/* Pending Requests */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Pending Requests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingRequests.map((user) => (
              <div key={user.id} className="bg-white rounded-lg shadow-md p-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{user.username}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="mt-4 flex space-x-2">
                  <button
                    onClick={() => handleAcceptRequest(user.id)}
                    className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 flex items-center justify-center space-x-2"
                  >
                    <Check className="h-5 w-5" />
                    <span>Accept</span>
                  </button>
                  <button
                    onClick={() => handleRejectRequest(user.id)}
                    className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 flex items-center justify-center space-x-2"
                  >
                    <UserMinus className="h-5 w-5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sent Requests */}
 {/*       <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Sent Requests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sentRequests.map((user) => (
              <div key={user.id} className="bg-white rounded-lg shadow-md p-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{user.username}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    disabled
                    className="w-full bg-gray-100 text-gray-500 py-2 px-4 rounded-md flex items-center justify-center space-x-2"
                  >
                    <UserPlus className="h-5 w-5" />
                    <span>Request Sent</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
}
