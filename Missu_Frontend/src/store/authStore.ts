import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import axios from "axios";
import { AuthState } from '../types';
import { connectSocket, disconnectSocket } from "../utils/socket";


export const useAuthStore = create<AuthState>((set) => ({
  user:JSON.parse(localStorage.getItem('user'))||"",
  isAuthenticated: (localStorage.getItem('user'))?true:false,
  isLoading: false,
  error: null,

  login: async (email: string, password: string) => {
    try {
      set({ isLoading: true, error: null });
      
      const response = await axios.post("http://localhost:3000/api/v1/user/login", 
        { email, password },
        { withCredentials: true }
      );
      const { user } = response.data;

      // Connect to socket and register user
      connectSocket(user.id);
      localStorage.setItem('user',JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to login. Please try again.',
        isLoading: false,
      });
    }
  },

  logout: async () => {
    console.log("Logout");
    disconnectSocket();
    
    try {
      await axios.delete("http://localhost:3000/api/v1/user/logout",
        { withCredentials: true }
      );
      
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      set({ user: null, isAuthenticated: false, error: null });
    }
  },
  signup: async (username: string, email: string, password: string, firstname: string, lastname: string) => {
    try {
      console.log("okk");
      
      set({ isLoading: true, error: null });

      const userData = {
        id: uuidv4(),
        username,
        email,
        password,
        firstname,
        lastname
      };

      const response = await axios.post(
        "http://localhost:3000/api/v1/user/register",
        userData,
        { withCredentials: true }
      );
      console.log("user signup",response.data);
      

       const { user } = response.data;
       set({ user, isAuthenticated: false, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to signup. Please try again.',
        isLoading: false,
      });
    }
  },

  clearError: () => set({ error: null }),
}));