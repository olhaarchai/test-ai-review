export type UserRole = 'developer' | 'startup';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  skills: string[];
  avatarUrl: string | null;
  bio: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  skills: string[];
}
