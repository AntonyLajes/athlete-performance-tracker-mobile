import { api } from '../client';
import { UserResponseSchema, UserSchema } from '../../../schemas/user/user.schema';
import { LoginUserRequest, LoginUserResponse } from '../../../contracts/dto/user/login-user.dto';

export const userService = {
  login: async (data: LoginUserRequest): Promise<LoginUserResponse> => {
    return api.post<LoginUserResponse>('/auth/login', data);
  },

  registerUser: async (data: UserSchema): Promise<UserResponseSchema> => {
    return api.post<UserResponseSchema>('/auth/register', data);
  },

  getCurrentUser: async (): Promise<UserResponseSchema> => {
    return api.get<UserResponseSchema>('/users/me');
  },

  updateCurrentUser: async (data: UserSchema): Promise<UserResponseSchema> => {
    return api.put<UserResponseSchema>('/users/me', data);
  },
};
