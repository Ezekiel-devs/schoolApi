import { z } from 'zod';
import { Mode } from '@prisma/client';

const params = z.object({
  id: z.string().cuid(),
});

export const CreatePaymentSchema = z.object({
  body: z.object({
    amount: z.number().positive(),
    datePay: z.string().datetime(), // Ex: "2024-09-01T12:00:00.000Z"
    mode: z.nativeEnum(Mode).default(Mode.CASH),
    receiptNumber: z.number().int().positive(),
    studentFeeId: z.string().cuid(),
  }),
});

export const PaymentIdParamSchema = z.object({ params });

export const FeeIdParamSchema = z.object({
    params: z.object({
        studentFeeId: z.string().cuid()
    })
})