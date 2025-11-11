import { Router } from 'express';
import { authMiddleware } from '../middlewares/authM.js';
import { roleMiddleware } from '../middlewares/roleM.js';
import { validate } from '../middlewares/validateM.js';
import { Role } from '@prisma/client';
import { StudentReportQuerySchema, StatsQuerySchema } from '../schemas/reportSchema.js';
import * as ReportController from '../controllers/reportC.js';

const reportRoutes = Router();

reportRoutes.use(authMiddleware);

// Permissions pour voir les rapports : Coordinateurs, Admins, Directeurs
const reportPermissions = [Role.CLASS_COORDINATOR, Role.ADMIN, Role.DIRECTOR];

reportRoutes.get(
    '/student-card', 
    [roleMiddleware(reportPermissions), validate(StudentReportQuerySchema)], 
    ReportController.getStudentReportCard
);

reportRoutes.get(
    '/student-card/pdf', // Nouvelle route
    [roleMiddleware(reportPermissions), validate(StudentReportQuerySchema)], 
    ReportController.getStudentReportCardAsPDF
);

reportRoutes.get(
    '/financial-student',
    [roleMiddleware(reportPermissions), validate(StudentReportQuerySchema)],
    ReportController.getStudentFinancialReport
);

reportRoutes.get(
    '/class-stats',
    [roleMiddleware(reportPermissions), validate(StatsQuerySchema)],
    ReportController.getClassStats
);



export default reportRoutes;