import { z } from 'zod';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateSequenceSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Name must be at least 3 characters long"),
    number: z.number().int().min(1).max(6),
    yearId: z.string().cuid(),
  }),
});

export const UpdateSequenceSchema = z.object({
  params,
  body: CreateSequenceSchema.shape.body.partial(),
});

export const SequenceIdParamSchema = z.object({ params });