import { User } from '@/src/contracts/entities/user.entity';
import { api } from '../client';
import {
  RegisterUserRequest,
  RegisterUserResponse,
} from '@/src/contracts/dto/user/register-user.dto';
import { LoginUserRequest, LoginUserResponse } from '@/src/contracts/dto/user/login-user.dto';

// Service for user requests
export const userService = {
  // Register user
  register: async (data: RegisterUserRequest): Promise<RegisterUserResponse> => {
    return api.post<RegisterUserResponse>('/auth/register', data);
  },

  // Login user
  login: async (data: LoginUserRequest): Promise<LoginUserResponse> => {
    return api.post<LoginUserResponse>('/auth/login', data);
  },

  // Get user by id
  getUserById: async (id: string): Promise<User> => {
    return api.get<User>(`/user/${id}`);
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    return api.get<User>('/users/me');
  },

  // Update user
  updateUser: async (id: string, data: Partial<RegisterUserRequest>): Promise<User> => {
    return api.put<User>(`/user/${id}`, data);
  },

  // Delete user
  deleteUser: async (id: string): Promise<void> => {
    return api.delete<void>(`/user/${id}`);
  },
};
