import { api } from '../client';
import { UserResponseSchema, UserSchema } from '../../../schemas/user/user.schema';

export const userService = {
  getCurrentUser: async (): Promise<UserResponseSchema> => {
    return api.get<UserResponseSchema>('/users/me');
  },

  updateCurrentUser: async (data: UserSchema): Promise<UserResponseSchema> => {
    return api.put<UserResponseSchema>('/users/me', data);
  },
};
