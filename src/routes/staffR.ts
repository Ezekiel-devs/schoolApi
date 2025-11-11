// src/routes/staff.routes.ts
import { Router } from 'express';
import { register, login, me } from '../controllers/staffC.js';
import { validate } from '../middlewares/validateM.js';
import { RegisterStaffSchema, LoginSchema } from '../schemas/staffSchema.js';
import { authMiddleware } from '../middlewares/authM.js';

const staffRoutes = Router();

staffRoutes.post('/register', validate(RegisterStaffSchema), register);
staffRoutes.post('/login', validate(LoginSchema), login);
staffRoutes.get('/me', [authMiddleware], me);

export default staffRoutes;