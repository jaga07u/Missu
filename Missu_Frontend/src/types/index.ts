export interface User {
  id: number;
  username: string;
  email: string;
  avatar?: string;
  isFriend?:boolean;
}

export interface Notification {
  id: string;
  username?:string;
  type: 'friend_request' | 'miss_you' | 'Accepted' ;
  from: string;
  to: string;
  createdAt: Date;
  read: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (username: string, email: string, password: string) => Promise<void>;
  clearError: () => void;
}