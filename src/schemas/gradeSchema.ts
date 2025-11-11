import { z } from 'zod';

const params = z.object({
  id: z.string().cuid(),
});


export const CreateGradeSchema = z.object({
  body: z.object({
    value: z.number().min(0).max(20),
    studentId: z.string().cuid(),
    subjectId: z.string().cuid(),
    sequenceId: z.string().cuid(),
  }),
});

export const UpdateGradeSchema = z.object({
    params,
    body: z.object({
        value: z.number().min(0).max(20),
    })
});

export const GradeIdParamSchema = z.object({params});