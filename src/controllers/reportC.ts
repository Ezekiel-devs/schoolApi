import type { Request, Response } from 'express';
import * as ReportService from '../services/reportS.js';
import { generateReportCardPDF } from '../services/pdfS.js';

export const getStudentReportCard = async (req: Request, res: Response) => {
    const { studentId, yearId } = req.query;
    if (typeof studentId !== 'string' || typeof yearId !== 'string') {
        throw new Error("studentId and yearId are required query parameters.");
    }
    const report = await ReportService.generateStudentReportCard(studentId, yearId);
    res.status(200).json(report);
}

export const getStudentFinancialReport = async (req: Request, res: Response) => {
    const { studentId, yearId } = req.query;
    if (typeof studentId !== 'string' || typeof yearId !== 'string') {
        throw new Error("studentId and yearId are required query parameters.");
    }
    const report = await ReportService.generateStudentFinancialReport(studentId, yearId);
    res.status(200).json(report);
}

export const getClassStats = async (req: Request, res: Response) => {
    const { yearId } = req.query;
    if (typeof yearId !== 'string') {
        throw new Error("yearId is a required query parameter.");
    }
    const stats = await ReportService.getClassEnrollmentStats(yearId);
    res.status(200).json(stats);
}

export const getStudentReportCardAsPDF = async (req: Request, res: Response) => {
    const { studentId, yearId } = req.query;
    if (typeof studentId !== 'string' || typeof yearId !== 'string') {
        throw new Error("studentId and yearId are required query parameters.");
    }
    
    // 1. Récupérer les données du bulletin
    const reportData = await ReportService.generateStudentReportCard(studentId, yearId);

    // 2. Configurer les en-têtes de la réponse HTTP pour un PDF
    const fileName = `Bulletin_${reportData.student.lastName}_${reportData.student.firstName}.pdf`.replace(' ', '_');
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename=${fileName}`);

    // 3. Appeler le service de génération de PDF
    // Le service va "streamer" (envoyer au fur et à mesure) le PDF directement dans la réponse HTTP (res)
    generateReportCardPDF(reportData, res);
};