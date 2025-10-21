import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../api/services/user.service';
import { UserResponseSchema, UserSchema } from '../../schemas/user/user.schema';
import { ApiError } from '@/src/contracts/entities/api-error.entity';

export const useCurrentUser = () => {
  return useQuery<UserResponseSchema, ApiError>({
    queryKey: ['currentUser'],
    queryFn: userService.getCurrentUser,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation<UserResponseSchema, ApiError, UserSchema>({
    mutationFn: userService.updateCurrentUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};

export const useRegisterUser = () => {
  const queryClient = useQueryClient();

  return useMutation<UserResponseSchema, ApiError, UserSchema>({
    mutationFn: userService.registerUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
    },
  });
};
