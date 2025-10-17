import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userService } from '../api/services/user.service';
import { LoginUserRequest, LoginUserResponse } from '@/src/contracts/dto/user/login-user.dto';
import { ApiError } from '@/src/contracts/entities/api-error.entity';
import { apiClient } from '../api/client';

const TOKEN_KEY = 'auth_token';

// Hook for login
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation<LoginUserResponse, ApiError, LoginUserRequest>({
    mutationFn: userService.login,
    onSuccess: async (data) => {
      await AsyncStorage.setItem(TOKEN_KEY, data.access_token);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${data.access_token}`;
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};

// Hook for logout
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, void>({
    mutationFn: async () => {
      // Here you can call a logout endpoint if necessary
      // await userService.logout();
    },
    onSuccess: async () => {
      await AsyncStorage.removeItem(TOKEN_KEY);
      delete apiClient.defaults.headers.common['Authorization'];
      queryClient.clear();
    },
  });
};

// Hook for authentication state
export const useAuth = () => {
  const [isLogged, setIsLogged] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      if (token) {
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        try {
          await userService.getCurrentUser();
          setIsLogged(true);
        } catch (error) {
          await AsyncStorage.removeItem(TOKEN_KEY);
          delete apiClient.defaults.headers.common['Authorization'];
        }
      }
    } catch (error) {
      console.error('Error verifying authentication:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLogged,
    isLoading,
  };
};
