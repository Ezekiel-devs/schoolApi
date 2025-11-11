import { Router } from 'express';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { Role } from '@prisma/client';
import { academicYearParamsSchema, CreateAcademicYearSchema, UpdateAcademicYearSchema } from '../schemas/yearSchema.js';
import * as AcademicYearController from '../controllers/yearC.js';

const academicYearRoutes = Router();

academicYearRoutes.use(authMiddleware);

// Tout le staff peut voir les années académiques
academicYearRoutes.get('/', AcademicYearController.getAll);

// Seuls les Admins/Directeurs peuvent gérer les années
const writePermissions = [Role.ADMIN, Role.DIRECTOR];
academicYearRoutes.post('/', [roleMiddleware(writePermissions), validate(CreateAcademicYearSchema)], AcademicYearController.create);
academicYearRoutes.put('/:id', [roleMiddleware(writePermissions), validate(UpdateAcademicYearSchema)], AcademicYearController.update);
academicYearRoutes.delete('/:id', [roleMiddleware(writePermissions), validate(academicYearParamsSchema)], AcademicYearController.remove);

export default academicYearRoutes;