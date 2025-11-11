// src/routes/teach.routes.ts
import { Router } from 'express';
import { create, getAll, remove } from '../controllers/teachC.js';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { CreateTeachSchema } from '../schemas/teachSchema.js';
import { StudentIdParamSchema } from '../schemas/studentSchema.js'; // On réutilise ce schéma pour valider les IDs CUID
import { Role } from '@prisma/client';

const teachRoutes = Router();

teachRoutes.use(authMiddleware);

// Seuls les Admins et Directeurs peuvent voir et gérer les affectations
const permissions = [Role.ADMIN, Role.DIRECTOR];

teachRoutes.get('/', roleMiddleware(permissions), getAll);
teachRoutes.post('/', [roleMiddleware(permissions), validate(CreateTeachSchema)], create);
teachRoutes.delete('/:id', [roleMiddleware(permissions), validate(StudentIdParamSchema)], remove);

export default teachRoutes;