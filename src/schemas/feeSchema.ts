import { z } from 'zod';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateStudentFeeSchema = z.object({
  body: z.object({
    total: z.number().positive('Total must be a positive number'),
    description: z.string(),
    studentId: z.string().cuid(),
    yearId: z.string().cuid(),
  }),
});

export const UpdateStudentFeeSchema = z.object({
  params,
  body: z.object({
    total: z.number().positive().optional(),
    description: z.string().optional(),
  }),
});

export const FeeIdParamSchema = z.object({ params });