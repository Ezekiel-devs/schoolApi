import { Router } from 'express';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { Role } from '@prisma/client';
import { CreateSubjectSchema, subjectIdParamsSchema, UpdateSubjectSchema } from '../schemas/subjectSchema.js';
import * as SubjectController from '../controllers/subjectC.js';

const subjectRoutes = Router();

subjectRoutes.use(authMiddleware);

// Tout le staff peut voir les matières
subjectRoutes.get('/', SubjectController.getAll);

// Seuls les Admins/Directeurs peuvent gérer les matières
const writePermissions = [Role.ADMIN, Role.DIRECTOR];
subjectRoutes.post('/', [roleMiddleware(writePermissions), validate(CreateSubjectSchema)], SubjectController.create);
subjectRoutes.put('/:id', [roleMiddleware(writePermissions), validate(UpdateSubjectSchema)], SubjectController.update);
subjectRoutes.delete('/:id', [roleMiddleware(writePermissions), validate(subjectIdParamsSchema)], SubjectController.remove);

export default subjectRoutes;