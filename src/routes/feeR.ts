import { Router } from 'express';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { Role } from '@prisma/client';
import { CreateStudentFeeSchema, UpdateStudentFeeSchema, FeeIdParamSchema } from '../schemas/feeSchema.js';
import * as FeeController from '../controllers/feeC.js';

const feeRoutes = Router();

feeRoutes.use(authMiddleware);

// Seuls les Admins et Directeurs peuvent gérer les frais de scolarité
const permissions = [Role.ADMIN, Role.DIRECTOR];
// Les coordinateurs de classe pourraient avoir un accès en lecture
const readPermissions = [Role.CLASS_COORDINATOR, ...permissions];

feeRoutes.get('/', roleMiddleware(readPermissions), FeeController.getAll);
feeRoutes.get('/:id', [roleMiddleware(readPermissions), validate(FeeIdParamSchema)], FeeController.getById);
feeRoutes.post('/', [roleMiddleware(permissions), validate(CreateStudentFeeSchema)], FeeController.create);
feeRoutes.put('/:id', [roleMiddleware(permissions), validate(UpdateStudentFeeSchema)], FeeController.update);
feeRoutes.delete('/:id', [roleMiddleware(permissions), validate(FeeIdParamSchema)], FeeController.remove);

export default feeRoutes;