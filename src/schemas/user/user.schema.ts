import { z } from 'zod';

export const experienceLevels = ['beginner', 'intermediate', 'advanced', 'professional'] as const;

export const userSchema = z.object({
  name: z.string({ error: 'Name is required' }).min(1, { message: 'Name is required' }),
  sport: z.string({ error: 'Sport is required' }).min(1, { message: 'Sport is required' }),
  experience_level: z.enum(experienceLevels, { error: 'Experience level is required' }),
});

export const userResponseSchema = z.object({
  email: z.string(),
  name: z.string(),
  sport: z.string(),
  experience_level: z.enum(experienceLevels),
  id: z.string(),
  created_at: z.string(),
});

export type UserSchema = z.infer<typeof userSchema>;
export type UserResponseSchema = z.infer<typeof userResponseSchema>;
