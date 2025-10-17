import { useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userService } from '../api/services/user.service';
import { LoginUserRequest, LoginUserResponse } from '@/src/contracts/dto/user/login-user.dto';
import { ApiError } from '@/src/contracts/entities/api-error.entity';
import { apiClient } from '../api/client';

interface AuthState {
  isLogged: boolean;
  isLoading: boolean;
  token: string | null;

  // Actions
  setToken: (token: string) => void;
  clearToken: () => void;
  setLoading: (loading: boolean) => void;
  checkAuth: () => Promise<void>;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isLogged: false,
      isLoading: true,
      token: null,

      setToken: (token: string) => {
        set({ token, isLogged: true });
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      },

      clearToken: () => {
        set({ token: null, isLogged: false });
        delete apiClient.defaults.headers.common['Authorization'];
      },

      setLoading: (isLoading: boolean) => {
        set({ isLoading });
      },

      checkAuth: async () => {
        const { token } = get();
        if (token) {
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;

          try {
            await userService.getCurrentUser();
            set({ isLogged: true });
          } catch (error) {
            console.log('Token is invalid, clearing...');
            get().clearToken();
          }
        } else {
          console.log('No token found');
        }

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
  const { setToken } = useAuthStore();

  return useMutation<LoginUserResponse, ApiError, LoginUserRequest>({
    mutationFn: userService.login,
    onSuccess: (data) => {
      setToken(data.access_token);
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
    onError: (error) => {
      console.log('Login failed:', error);
    },
  });
};

// Hook for logout
export const useLogout = () => {
  const queryClient = useQueryClient();
  const { clearToken } = useAuthStore();

  return useMutation<void, ApiError, void>({
    mutationFn: async () => {
      // Here you can call a logout endpoint if necessary
      // await userService.logout();
    },
    onSuccess: () => {
      clearToken();
      queryClient.clear();
    },
  });
};

// Hook for authentication state
export const useAuth = () => {
  const { isLogged, isLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    // Always check on initialization
    checkAuth();
  }, []);

  return {
    isLogged,
    isLoading,
  };
};
