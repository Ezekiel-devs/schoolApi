import type { Decimal } from '@prisma/client/runtime/binary';
import PDFDocument from 'pdfkit';
import { Writable } from 'stream';

// Le type de données que cette fonction attend.
// C'est le type de retour de notre `generateStudentReportCard`.
type ReportCardData = {
    student: {
        firstName: string;
        lastName: string;
        matricule: string;
        birthdate: string | Date;
    };
    academicYear: string;
    classroom: string;
    report: {
        subjectName: string;
        grades: { sequence: string; value: number | Decimal }[];
        average: number | Decimal;
        credit: number;
    }[];
    generalAverage: number | Decimal;
};

export function generateReportCardPDF(data: ReportCardData, stream: Writable) {
    const doc = new PDFDocument({
        size: 'A4',
        margin: 50,
        info: {
            Title: `Bulletin de notes - ${data.student.firstName} ${data.student.lastName}`,
            Author: 'School Management',
        }
    });

    const birthdate = new Date(data.student.birthdate);
    const formattedBirthdate = birthdate.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });

    // On "pipe" (envoie) le contenu du PDF vers le flux de sortie (qui sera la réponse HTTP)
    doc.pipe(stream);

    // --- EN-TÊTE ---
    doc.fontSize(20).font('Helvetica-Bold').text('BULLETIN DE NOTES', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).font('Helvetica').text(`Année Académique : ${data.academicYear}`, { align: 'center' });
    doc.moveDown(2);

    // --- INFORMATIONS DE L'ÉLÈVE ---
    doc.fontSize(14).font('Helvetica-Bold').text('Informations de l\'élève');
    doc.fontSize(10).font('Helvetica');
    doc.text(`Nom et Prénom : ${data.student.firstName} ${data.student.lastName}`);
    doc.text(`Matricule : ${data.student.matricule}`);
    doc.text(`Date de naissance : ${formattedBirthdate}`); 
    doc.text(`Classe : ${data.classroom}`);
    doc.moveDown(2);

    // --- TABLEAU DES NOTES ---
    doc.fontSize(14).font('Helvetica-Bold').text('Résultats Scolaires');
    doc.moveDown();

    const tableTop = doc.y;
    const itemX = 50;
    const subjectX = 50;
    const avgX = 300;
    const creditX = 400;
    const detailsX = 500;

    // En-têtes du tableau
    doc.fontSize(10).font('Helvetica-Bold');
    doc.text('Matière', subjectX, tableTop);
    doc.text('Moyenne/20', avgX, tableTop, { width: 90, align: 'right' });
    doc.text('Crédits', creditX, tableTop, { width: 90, align: 'right' });
    doc.moveDown();
    const headerY = doc.y;
    doc.strokeColor("#aaaaaa").moveTo(itemX, headerY).lineTo(550, headerY).stroke();

    // Lignes du tableau
    doc.font('Helvetica');
    for (const subject of data.report) {
        const rowY = doc.y;
        doc.text(subject.subjectName, subjectX, rowY);
        doc.text(subject.average.toFixed(2), avgX, rowY, { width: 90, align: 'right' });
        doc.text(subject.credit.toString(), creditX, rowY, { width: 90, align: 'right' });
        doc.moveDown();
        const lineY = doc.y;
        doc.strokeColor("#dddddd").moveTo(itemX, lineY).lineTo(550, lineY).stroke();
    }
    doc.moveDown(2);

    // --- MOYENNE GÉNÉRALE ---
    doc.fontSize(12).font('Helvetica-Bold');
    doc.text(`MOYENNE GÉNÉRALE : ${data.generalAverage.toFixed(2)} / 20`, { align: 'right' });
    doc.moveDown(3);

    // --- PIED DE PAGE ---
    doc.fontSize(8).font('Helvetica-Oblique').text('Document généré par School Management System.', 50, 750, {
        align: 'center',
        lineBreak: false
    });

    // Finaliser le PDF
    doc.end();
}