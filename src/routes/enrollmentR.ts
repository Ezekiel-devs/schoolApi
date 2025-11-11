import { Router } from 'express';
import { create, getAll, remove } from '../controllers/enrollmentC.js';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { CreateEnrollmentSchema } from '../schemas/enrollmentSchema.js';
import { StudentIdParamSchema } from '../schemas/studentSchema.js'; // On réutilise ce schéma pour valider les IDs
import { Role } from '@prisma/client';

const enrollmentRoutes = Router();

enrollmentRoutes.use(authMiddleware);

// Permissions : seuls les admins et directeurs peuvent voir et gérer les inscriptions
const permissions = [Role.ADMIN, Role.DIRECTOR];

enrollmentRoutes.get('/', roleMiddleware(permissions), getAll);
enrollmentRoutes.post('/', [roleMiddleware(permissions), validate(CreateEnrollmentSchema)], create);
enrollmentRoutes.delete('/:id', [roleMiddleware(permissions), validate(StudentIdParamSchema)], remove);

export default enrollmentRoutes;