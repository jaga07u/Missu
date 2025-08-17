export interface User {
  id: string;
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  password?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (username: string, email: string, password: string, firstname: string, lastname: string) => Promise<void>;
  clearError: () => void;
}