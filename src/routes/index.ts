import { Router } from "express";
import staffRoutes from "./staffR.js";
import studentRoutes from "./studentR.js";
import classroomRoutes from "./classroomR.js";
import subjectRoutes from "./subjectR.js";
import academicYearRoutes from "./yearR.js";
import enrollmentRoutes from "./enrollmentR.js";
import teachRoutes from "./teachR.js";
import sequenceRoutes from "./sequenceR.js";
import gradeRoutes from "./gradeR.js";
import feeRoutes from "./feeR.js";
import paymentRoutes from "./paymentR.js";
import reportRoutes from "./reportR.js";


const rootRouter:Router = Router()

rootRouter.use('/staff', staffRoutes)
rootRouter.use('/student', studentRoutes)
rootRouter.use('/classroom', classroomRoutes)
rootRouter.use('/subject', subjectRoutes)
rootRouter.use('/year', academicYearRoutes)
rootRouter.use('/enrollment', enrollmentRoutes)
rootRouter.use('/teach', teachRoutes)
rootRouter.use('/sequence', sequenceRoutes)
rootRouter.use('/grade', gradeRoutes)
rootRouter.use('/fee', feeRoutes)
rootRouter.use('/payment', paymentRoutes)
rootRouter.use('/report', reportRoutes)

export default rootRouter