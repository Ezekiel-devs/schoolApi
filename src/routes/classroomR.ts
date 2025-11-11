// src/routes/classroom.routes.ts
import { Router } from 'express';
import { create, getAll, remove, update } from '../controllers/classroomC.js';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { classroomIdParamsSchema, CreateClassroomSchema, UpdateClassroomSchema } from '../schemas/classroomSchema.js';
import { Role } from '@prisma/client';

const classroomRoutes = Router();

// Toutes les routes pour les classes sont protégées
classroomRoutes.use(authMiddleware);

// Seuls les enseignants et plus peuvent voir la liste
classroomRoutes.get('/', roleMiddleware([Role.TEACHER, Role.CLASS_COORDINATOR, Role.ADMIN, Role.DIRECTOR]), getAll);

// Seuls les Admins et Directeurs peuvent créer/modifier/supprimer
const writePermissions = [Role.ADMIN, Role.DIRECTOR];
classroomRoutes.post('/', [roleMiddleware(writePermissions), validate(CreateClassroomSchema)], create);
classroomRoutes.put('/:id', [roleMiddleware(writePermissions), validate(UpdateClassroomSchema)], update);
classroomRoutes.delete('/:id', [roleMiddleware(writePermissions), validate(classroomIdParamsSchema)], remove);

export default classroomRoutes;