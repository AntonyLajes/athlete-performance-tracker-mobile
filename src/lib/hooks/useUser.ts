import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../api/services/user.service';
import { User } from '@/src/contracts/entities/user.entity';
import { RegisterUserRequest } from '@/src/contracts/dto/user/register-user.dto';
import { RegisterUserResponse } from '@/src/contracts/dto/user/register-user.dto';
import { ApiError } from '@/src/contracts/entities/api-error.entity';
import { LoginUserRequest, LoginUserResponse } from '../../contracts/dto/user/login-user.dto';

// Hook for user registration
export const useRegisterUser = () => {
  const queryClient = useQueryClient();

  return useMutation<RegisterUserResponse, ApiError, RegisterUserRequest>({
    mutationFn: userService.register,
    onSuccess: (data) => {
      // Invalidate related queries after successful registration
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};

// Hook for getting user by id
export const useUser = (id: string) => {
  return useQuery<User, ApiError>({
    queryKey: ['user', id],
    queryFn: () => userService.getUserById(id),
    enabled: !!id, // Only execute if id is defined
  });
};

// Hook for getting current user
export const useCurrentUser = () => {
  return useQuery<User, ApiError>({
    queryKey: ['currentUser'],
    queryFn: userService.getCurrentUser,
  });
};

// Hook for updating user
export const useUpdateUser = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation<User, ApiError, Partial<RegisterUserRequest>>({
    mutationFn: (data) => userService.updateUser(id, data),
    onSuccess: (data) => {
      // Update specific user cache
      queryClient.setQueryData(['user', id], data);
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};

// Hook for deleting user
export const useDeleteUser = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, void>({
    mutationFn: () => userService.deleteUser(id),
    onSuccess: () => {
      // Remove user from cache
      queryClient.removeQueries({ queryKey: ['user', id] });
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};
