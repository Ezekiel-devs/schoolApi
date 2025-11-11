// src/routes/student.routes.ts
import { Router } from 'express';
import { create, getAll, getById, update, remove } from '../controllers/studentC.js';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { CreateStudentSchema, StudentIdParamSchema, UpdateStudentSchema } from '../schemas/studentSchema.js';
import { Role } from '@prisma/client';

const studentRoutes = Router();

// Toutes les routes pour les élèves nécessitent une authentification
studentRoutes.use(authMiddleware);

// Routes de lecture (accessibles à tous les membres du staff)
studentRoutes.get('/', getAll);
studentRoutes.get('/:id', getById);

// Routes d'écriture (réservées aux Admins et Directeurs)
const writePermissions = [Role.ADMIN, Role.DIRECTOR];

studentRoutes.post('/', [roleMiddleware(writePermissions), validate(CreateStudentSchema)], create);
studentRoutes.put('/:id', [roleMiddleware(writePermissions), validate(UpdateStudentSchema)], update);
studentRoutes.delete('/:id', [roleMiddleware(writePermissions), validate(StudentIdParamSchema)], remove);

export default studentRoutes;