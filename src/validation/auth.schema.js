import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().min(1, 'name is required'),
  email: z.string().email('valid email is required'),
  password: z.string().min(8, 'password must be at least 8 chars'),
});

export const loginSchema = z.object({
  email: z.string().email('valid email is required'),
  password: z.string().min(8, 'password must be at least 8 chars'),
});
