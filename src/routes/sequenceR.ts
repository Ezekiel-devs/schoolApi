import { Router } from 'express';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { Role } from '@prisma/client';
import { CreateSequenceSchema, UpdateSequenceSchema, SequenceIdParamSchema } from '../schemas/sequenceSchema.js';
import * as SequenceController from '../controllers/sequenceC.js';

const sequenceRoutes = Router();

sequenceRoutes.use(authMiddleware);

const readPermissions = [Role.TEACHER, Role.CLASS_COORDINATOR, Role.ADMIN, Role.DIRECTOR];
const writePermissions = [Role.ADMIN, Role.DIRECTOR];

sequenceRoutes.get('/', roleMiddleware(readPermissions), SequenceController.getAll);
sequenceRoutes.get('/:id', [roleMiddleware(readPermissions), validate(SequenceIdParamSchema)], SequenceController.getById);
sequenceRoutes.post('/', [roleMiddleware(writePermissions), validate(CreateSequenceSchema)], SequenceController.create);
sequenceRoutes.put('/:id', [roleMiddleware(writePermissions), validate(UpdateSequenceSchema)], SequenceController.update);
sequenceRoutes.delete('/:id', [roleMiddleware(writePermissions), validate(SequenceIdParamSchema)], SequenceController.remove);

export default sequenceRoutes;