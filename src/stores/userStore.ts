import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  phoneNumber?: string;
  createdAt?: string;
}

export interface SignUpData {
  name: string;
  username: string;
  email: string;
  phoneNumber?: string;
  password: string;
}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignUpData) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  clearError: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const apiUrl = import.meta.env.VITE_API_URL || 'https://api.staging.spir.health';
          
          const response = await fetch(`${apiUrl}/api/web/user/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || errorData.error || 'Login failed');
          }

          const data = await response.json();
          
          // API returns { data: { accessToken, user } }
          if (data.data && data.data.accessToken) {
            localStorage.setItem('token', data.data.accessToken);
            
            set({
              user: data.data.user || data.data,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            throw new Error('Invalid response format');
          }
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'An error occurred during login',
            isLoading: false,
            isAuthenticated: false,
            user: null,
          });
          throw error;
        }
      },

      signup: async (data: SignUpData) => {
        set({ isLoading: true, error: null });
        
        try {
          const apiUrl = import.meta.env.VITE_API_URL || 'https://api.staging.spir.health';
          
          const response = await fetch(`${apiUrl}/api/web/user/register`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || errorData.error || 'Signup failed');
          }

          const responseData = await response.json();
          
          // API returns { data: { accessToken, user } }
          if (responseData.data && responseData.data.accessToken) {
            localStorage.setItem('token', responseData.data.accessToken);
            
            set({
              user: responseData.data.user || responseData.data,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            throw new Error('Invalid response format');
          }
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'An error occurred during signup',
            isLoading: false,
            isAuthenticated: false,
            user: null,
          });
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('token');
        set({
          user: null,
          isAuthenticated: false,
          error: null,
        });
      },

      setUser: (user: User) => {
        set({
          user,
          isAuthenticated: true,
        });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'user-storage', // unique name for localStorage
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }), // Only persist user and isAuthenticated
    }
  )
);

