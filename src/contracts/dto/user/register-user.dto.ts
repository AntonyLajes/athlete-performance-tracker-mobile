import { User } from '../../entities/user.entity';

export type RegisterUserRequest = Omit<User, 'id' | 'createdAt' | 'updatedAt'> & {
  password: string;
};

export type RegisterUserResponse = {
  user: User;
  token: string;
};
