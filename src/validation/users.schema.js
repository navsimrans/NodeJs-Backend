// describes what a "user" should look like
import { z } from 'zod';

export const userCreateSchema = z.object({
  name: z.string().min(1, 'name is required'),
  email: z.string().email('email must be valid').optional(),
});

export const userUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: 'provide at least one field to update',
});

export const idParamSchema = z.object({
  id: z.string().regex(/^\d+$/, 'id must be a number'),
});
