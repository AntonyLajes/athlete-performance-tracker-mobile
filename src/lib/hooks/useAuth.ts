import { useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userService } from '../api/services/user.service';
import { LoginUserRequest, LoginUserResponse } from '@/src/contracts/dto/user/login-user.dto';
import { ApiError } from '@/src/contracts/entities/api-error.entity';
import { User } from '@/src/contracts/entities/user.entity';
import { apiClient } from '../api/client';

interface AuthState {
  isLogged: boolean;
  isLoading: boolean;
  token: string | null;
  user: User | null;

  // Actions
  setToken: (token: string) => void;
  clearToken: () => void;
  setLoading: (loading: boolean) => void;
  setUser: (user: User) => void;
  clearUser: () => void;
  checkAuth: () => Promise<void>;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isLogged: false,
      isLoading: true,
      token: null,
      user: null,

      setToken: (token: string) => {
        set({ token, isLogged: true });
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      },

      clearToken: () => {
        console.log('🧹 Clearing token and setting isLogged to false');
        set({ token: null, isLogged: false, user: null });
        delete apiClient.defaults.headers.common['Authorization'];
      },

      setLoading: (isLoading: boolean) => {
        set({ isLoading });
      },

      setUser: (user: User) => {
        set({ user });
      },

      clearUser: () => {
        console.log('🧹 Clearing user data');
        set({ user: null });
      },

      checkAuth: async () => {
        console.log('🔍 Checking authentication...');
        const { token } = get();

        if (token) {
          console.log('🔑 Token found, setting header...');
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;

          // Wait a bit to ensure header is set
          await new Promise((resolve) => setTimeout(resolve, 100));

          try {
            console.log('👤 Fetching user data...');
            const user = await userService.getCurrentUser();
            console.log('✅ User data fetched successfully:', user.name);
            set({ isLogged: true, user });
          } catch (error: any) {
            console.log('❌ Error occurred:', error);

            // Only clear token if it's actually a 401 (token invalid)
            if (error?.status_code === 401) {
              console.log('🚫 401 Unauthorized - Token is invalid, clearing');
              get().clearToken();
              get().clearUser();
            } else {
              console.log('⚠️ Other error occurred, keeping token');
            }
          }
        } else {
          console.log('🚫 No token found');
        }

        console.log('🏁 Auth check completed');
        set({ isLoading: false });
      },
    }),
    {
      name: 'auth-storage',
      storage: {
        getItem: async (name: string) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name: string, value: any) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name: string) => {
          await AsyncStorage.removeItem(name);
        },
      },
    }
  )
);

// Hook for login
export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setToken, setUser } = useAuthStore();

  return useMutation<LoginUserResponse, ApiError, LoginUserRequest>({
    mutationFn: userService.login,
    onSuccess: async (data) => {
      console.log('🔑 Login successful, setting token...');
      setToken(data.access_token);

      try {
        console.log('👤 Fetching user data after login...');
        const user = await userService.getCurrentUser();
        console.log('✅ User data fetched:', user.name);
        setUser(user);
      } catch (error) {
        console.log('❌ Failed to fetch user data:', error);
      }

      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
    onError: (error) => {
      console.log('❌ Login failed:', error);
    },
  });
};

// Hook for logout
export const useLogout = () => {
  const queryClient = useQueryClient();
  const { clearToken, clearUser } = useAuthStore();

  return useMutation<void, ApiError, void>({
    mutationFn: async () => {
      // Here you can call a logout endpoint if necessary
      // await userService.logout();
    },
    onSuccess: () => {
      console.log('🚪 Logging out...');
      clearToken();
      clearUser();
      queryClient.clear();
    },
  });
};

// Hook for authentication state
export const useAuth = () => {
  const { isLogged, isLoading, user, checkAuth } = useAuthStore();

  useEffect(() => {
    // Always check on initialization
    checkAuth();
  }, []);

  // Log state changes for debugging
  useEffect(() => {
    console.log('🔄 Auth state changed:', { isLogged, isLoading, user: user?.name || 'null' });
  }, [isLogged, isLoading, user]);

  return {
    isLogged,
    isLoading,
    user,
  };
};
