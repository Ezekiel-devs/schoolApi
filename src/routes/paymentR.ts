import { Router } from 'express';
import * as PaymentController from '../controllers/paymentC.js';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { Role } from '@prisma/client';
import { CreatePaymentSchema, FeeIdParamSchema, PaymentIdParamSchema } from '../schemas/paymentSchema.js';

const paymentRoutes = Router();

paymentRoutes.use(authMiddleware);

const permissions = [Role.ADMIN, Role.DIRECTOR];
const readPermissions = [Role.CLASS_COORDINATOR, ...permissions];

paymentRoutes.post('/', [roleMiddleware(permissions), validate(CreatePaymentSchema)], PaymentController.create);
paymentRoutes.get('/fee/:studentFeeId', [roleMiddleware(readPermissions), validate(FeeIdParamSchema)], PaymentController.getForFee);
paymentRoutes.delete('/:id', [roleMiddleware(permissions), validate(PaymentIdParamSchema)], PaymentController.remove);

export default paymentRoutes;