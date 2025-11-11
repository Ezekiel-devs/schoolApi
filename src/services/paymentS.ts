import { prisma } from '../db/index.js';
import { Prisma, Mode } from '@prisma/client';
import { BadRequestException, ErrorCode, NotFoundException } from '../exceptions/index.js';
import { Decimal } from '@prisma/client/runtime/library';

type PaymentData = {
    amount: number;
    datePay: string;
    mode: Mode;
    receiptNumber: number;
    studentFeeId: string;
}

export const createPayment = async (paymentData: PaymentData) => {
    const { studentFeeId, amount, ...rest } = paymentData;

    return prisma.$transaction(async (tx) => {
        const studentFee = await tx.studentFee.findUnique({
            where: { id: studentFeeId },
        });

        if (!studentFee) {
            throw new NotFoundException('Student Fee record not found', ErrorCode.STUDENT_FEE_NOT_FOUND);
        }

        //1. On convertit `amount` en `Decimal`
        const paymentAmount = new Decimal(amount);

        // 2. On utilise la méthode .comparedTo()
        // .comparedTo() retourne:
        //   1 si le premier nombre est plus grand
        //   0 s'ils sont égaux
        //  -1 si le premier nombre est plus petit
        if (paymentAmount.comparedTo(studentFee.remaining) > 0) {
            throw new BadRequestException(`Payment amount (${amount}) exceeds the remaining balance (${studentFee.remaining}).`, ErrorCode.PAYMENT_EXCEED);
        }

        const updatedFee = await tx.studentFee.update({
            where: { id: studentFeeId },
            data: {
                remaining: {
                    decrement: amount, // 'decrement' accepte un `number`, Prisma gère la conversion
                },
            },
        });


        const dataForPrisma: Prisma.PaymentCreateInput = {
            amount,
            ...rest,
            studentfee: { connect: { id: studentFeeId } }
        };

        const newPayment = await tx.payment.create({ data: dataForPrisma });

        return { newPayment, updatedFee };
    });
}

export const getPaymentsForFee = (studentFeeId: string) => {
    return prisma.payment.findMany({ 
        where: { studentfeeId: studentFeeId },
        orderBy: { datePay: 'asc' }
    });
}

export const deletePayment = async (id: string) => {
    return prisma.$transaction(async (tx) => {
        // 1. Trouver le paiement à supprimer pour connaître son montant
        const paymentToDelete = await tx.payment.findUnique({ where: { id } });
        if (!paymentToDelete) {
            throw new NotFoundException('Payment not found', ErrorCode.PAYMENT_NOT_FOUND);
        }

        // 2. Remettre à jour la facture parente en ré-ajoutant le montant
        await tx.studentFee.update({
            where: { id: paymentToDelete.studentfeeId },
            data: {
                remaining: {
                    increment: paymentToDelete.amount
                }
            }
        });

        // 3. Supprimer le paiement
        return tx.payment.delete({ where: { id } });
    });
}