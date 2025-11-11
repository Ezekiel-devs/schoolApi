import { Router } from 'express';
import * as GradeController from '../controllers/gradeC.js';
import { canModifyGradeMiddleware } from '../middlewares/gradeAuthM.js';
import { authMiddleware } from '../middlewares/authM.js';
import { validate } from '../middlewares/validateM.js';
import { CreateGradeSchema, UpdateGradeSchema, GradeIdParamSchema } from '../schemas/gradeSchema.js';
import { StudentIdParamSchema } from '../schemas/studentSchema.js';

const gradeRoutes = Router();

gradeRoutes.use(authMiddleware);

// Routes d'écriture protégées par le middleware de permission
gradeRoutes.post('/', [validate(CreateGradeSchema), canModifyGradeMiddleware], GradeController.create);
gradeRoutes.put('/:id', [validate(UpdateGradeSchema), canModifyGradeMiddleware], GradeController.update);
gradeRoutes.delete('/:id', [validate(GradeIdParamSchema), canModifyGradeMiddleware], GradeController.remove);

// Route de lecture (on peut affiner les permissions plus tard, ex: seuls les parents/élèves concernés)
gradeRoutes.get('/student/:studentId', [validate(StudentIdParamSchema)], GradeController.getByStudent);

export default gradeRoutes;