import { z } from 'zod';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateAcademicYearSchema = z.object({
  body: z.object({
    label: z.string().regex(/^\d{4}-\d{4}$/, { message: 'Label must be in YYYY-YYYY format (e.g., 2024-2025)' }),
    isCurrent: z.boolean().optional(),
  }),
});

export const UpdateAcademicYearSchema = z.object({
  params,
  body: CreateAcademicYearSchema.shape.body.partial(),
});

export const academicYearParamsSchema = z.object({ params });
