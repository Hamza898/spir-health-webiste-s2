import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id?: string;
  _id?: string;
  name: string;
  username: string;
  email: string;
  phoneNumber?: string;
  phone?: string;
  createdAt?: string;
  xp?: number;
  // Additional fields from API
  country?: string;
  birthday?: string;
  isVerified?: boolean;
  utcOffset?: string;
  currStreak?: number;
  longestStreak?: number;
  lockedInCount?: number;
  lockedInStreak?: number;
  longestLockinStreak?: number;
  loadoutBuildCount?: number;
  loadoutBuildStreak?: number;
  appOpened?: number;
  peakMode?: string;
  rewardClaimed?: boolean;
  isSubscribed?: boolean;
  isSubscribedMax?: boolean;
  isSubscribedPro?: boolean;
  playmodeXp?: number;
  lockinStreakData?: {
    lockinStreak?: number;
    longestLockinStreak?: number;
  };
  loadoutTemplateStreak?: {
    completed?: number;
    template?: string;
    timestamp?: string;
  };
  tallyAchievements?: {
    sleep?: any[];
    hydration?: any[];
    morning?: any[];
    midday?: any[];
    unwind?: any[];
    lockins?: any[];
    loadout?: any[];
  };
  achievements?: {
    sleepStreak?: {
      tallies?: any[];
      streaks?: {
        [key: string]: {
          x?: number;
          title?: string;
          total?: number;
          xp?: number;
          data?: any[];
        };
      };
    };
    hydrationStreak?: {
      tallies?: any[];
      streaks?: {
        [key: string]: {
          x?: number;
          title?: string;
          total?: number;
          xp?: number;
          data?: any[];
        };
      };
    };
    morningStreak?: {
      tallies?: any[];
      streaks?: {
        [key: string]: {
          x?: number;
          title?: string;
          total?: number;
          xp?: number;
          data?: any[];
        };
      };
    };
  };
  streakAchievements?: {
    loadout?: {
      [key: string]: {
        x?: number;
        id?: number;
        title?: string;
        requiredDays?: number;
        xp?: number;
        data?: any[];
      };
    };
    hydration?: {
      [key: string]: {
        x?: number;
        id?: number;
        title?: string;
        requiredDays?: number;
        xp?: number;
        valueToCheck?: string;
        data?: any[];
      };
    };
    sleep?: {
      [key: string]: {
        x?: number;
        id?: number;
        title?: string;
        requiredDays?: number;
        xp?: number;
        valueToCheck?: string;
        data?: any[];
      };
    };
  };
  habitCompletionStats?: any[];
  savedLoadoutTemplates?: any[];
  lastLogin?: string;
  idealSleepTime?: number;
  lastTalliesCheck?: any;
  maxClickCount?: number;
  proClickCount?: number;
  [key: string]: any; // Allow additional fields
}

export interface SignUpData {
  name: string;
  username: string;
  email: string;
  phone: string;
  country: string;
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
  refreshUser: () => Promise<void>;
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
          const apiUrl = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL;
          
          if (!apiUrl) {
            throw new Error('API URL not configured. Please set VITE_BACKEND_URL or VITE_API_URL in your .env file.');
          }
          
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
          const apiUrl = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL;
          
          if (!apiUrl) {
            throw new Error('API URL not configured. Please set VITE_BACKEND_URL or VITE_API_URL in your .env file.');
          }
          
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

      refreshUser: async () => {
        try {
          const token = localStorage.getItem('token');
          if (!token) {
            console.warn('No token found, cannot refresh user');
            return;
          }

          // Trim token to remove any whitespace
          const cleanToken = token.trim();
          
          if (!cleanToken) {
            console.warn('Invalid token, cannot refresh user');
            return;
          }

          const apiUrl = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL;
          
          if (!apiUrl) {
            console.error('API URL not configured. Cannot refresh user.');
            return;
          }
          
          // Endpoint: GET /api/web/user/get-user
          // Correct format: 'Authorization': 'Bearer ${token}' (with space after Bearer)
          console.log('🔄 Refreshing user data...', { endpoint: '/api/web/user/get-user' });
          
          const response = await fetch(`${apiUrl}/api/web/user/get-user`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${cleanToken}`, // Correct format: 'Bearer ' + token with space
              'Content-Type': 'application/json',
            },
          });

          if (response.ok) {
            const data = await response.json();
            console.log('📥 User data response:', data);
            
            // Handle different API response formats:
            // Format 1: { success: true, data: { _id, name, email, xp, ... } } ✅ This is the actual format
            // Format 2: { success: true, data: { user: {...} } }
            // Format 3: { data: { user: {...} } }
            // Format 4: { data: {...user...} }
            // Format 5: { user: {...} }
            // Format 6: {...user...} (direct user object)
            let userData = null;
            
            // API returns: { success: true, data: { _id, name, email, xp, ... } }
            if (data.success && data.data) {
              // Check if data has user property or is the user object itself
              if (data.data.user) {
                userData = data.data.user;
              } else if (data.data._id || data.data.id) {
                // Data is the user object itself (has _id or id)
                userData = data.data;
              }
            } else if (data.data?.user) {
              userData = data.data.user;
            } else if (data.data && (data.data._id || data.data.id)) {
              // Data is the user object itself
              userData = data.data;
            } else if (data.user) {
              userData = data.user;
            } else if (data._id || data.id) {
              // Response is the user object directly
              userData = data;
            }
            
            // Check for user ID (_id or id)
            const userId = userData?._id || userData?.id;
            
            if (userData && userId) {
              // Dispatch/update user state with new data from API
              // Include all user fields from API response
              set({
                user: {
                  ...userData,
                  // Map _id to id for consistency (set id after spread to ensure it's always set)
                  id: userId,
                  _id: userData._id || userId,
                  name: userData.name || userData.username || '',
                  username: userData.username || userData.name || '',
                  email: userData.email || '',
                  phoneNumber: userData.phoneNumber || userData.phone,
                  phone: userData.phone || userData.phoneNumber,
                  createdAt: userData.createdAt,
                  xp: userData.xp || 0,
                  playmodeXp: userData.playmodeXp || 0,
                },
                isAuthenticated: true,
                error: null, // Clear any previous errors
              });
              
              console.log('✅ User state updated successfully!', {
                id: userId,
                name: userData.name,
                email: userData.email,
                xp: userData.xp || 0,
              });
            } else {
              console.warn('⚠️ Invalid user data format in refresh response:', {
                response: data,
                hasId: !!userId,
                has_id: !!userData?._id,
                userData,
              });
            }
          } else {
            const errorData = await response.json().catch(() => ({}));
            console.error('❌ Failed to refresh user:', {
              status: response.status,
              statusText: response.statusText,
              error: errorData.message || errorData.error || 'Unknown error',
            });
          }
        } catch (error) {
          console.error('Error refreshing user:', error);
          // Don't throw - this is a background refresh
        }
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

