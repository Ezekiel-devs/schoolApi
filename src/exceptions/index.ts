export class HttpException extends Error {
  public readonly statusCode: number;
  public readonly errorCode: ErrorCode;
  public readonly errors: any;

  constructor(message: string, errorCode: ErrorCode, statusCode: number, errors: any) {
    super(message);
    this.errorCode = errorCode;
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export enum ErrorCode {
    // Staff/Auth (1xxx)
    STAFF_ALREADY_EXISTS = 1000,
    STAFF_NOT_FOUND = 1001,
    INCORRECT_CREDENTIALS = 1002, // Renommé pour être plus générique que "password"
    UNAUTHORIZED = 1003,
    FORBIDDEN = 1004, // Ajouté pour les erreurs d'autorisation (rôle)
    TOKEN_INVALID = 1005, // Ajouté pour les erreurs de JWT

    // Erreurs liées aux entrées (2xxx)
    VALIDATION_ERROR = 2001,
    DEPENDENCY_CONFLICT = 2002, // Pour les erreurs de suppression (clé étrangère)

    // Student (3xxx)
    STUDENT_ALREADY_ENROLLED = 3000,
    STUDENT_NOT_FOUND = 3001,
    STUDENT_ALREADY_EXISTS = 3002,


    // AcademicYear (4xxx)
    ACADEMIC_YEAR_NOT_FOUND = 4000,
    ACADEMIC_YEAR_ALREADY_EXISTS = 4001,

    // Classroom (5xxx)
    CLASSROOM_NOT_FOUND = 5000,
    CLASSROOM_ALREADY_EXISTS = 5001,

    // Subject (6xxx)
    SUBJECT_NOT_FOUND = 6000,
    SUBJECT_ALREADY_EXISTS = 6001,

    // Sequence (7xxx)
    SEQUENCE_NOT_FOUND = 7000,
    SEQUENCE_ALREADY_EXISTS = 7001,

    // Fee (8xxx)
    STUDENT_FEE_NOT_FOUND = 8000,
    PAYMENT_NOT_FOUND = 8001,
    RECEIPT_NUMBER_ALREADY_EXISTS = 8002,

    // Enrollment (1xx)
    ENROLLMENT_ALREADY_EXISTS = 100,
    TEACH_ALREADY_EXISTS = 101,

    // Erreurs génériques (9xxx)
    INTERNAL_SERVER_ERROR = 9000,
    GRADE_NOT_FOUND,
    PAYMENT_EXCEED,
    ENROLLMENT_NOT_FOUND,
    
    // Enrollment ()
    
    
    
    
}


// Conflit de ressources (409)
export class ConflictException extends HttpException {
    constructor(message: string, errorCode: ErrorCode, errors?: any) {
        super(message, errorCode, 409, errors);
    }
}

// BadRequest (400)
export class BadRequestException extends HttpException {
    constructor(message: string, errorCode: ErrorCode, errors?: any) {
        super(message, errorCode, 400, errors);
    }
}

// Not Found (404)
export class NotFoundException extends HttpException {
    constructor(message: string, errorCode: ErrorCode, errors?: any) {
        super(message, errorCode, 404, errors);
    }
}

// Unauthorized (401) - Problèmes d'authentification
export class UnauthorizedException extends HttpException {
    constructor(message: string, errorCode: ErrorCode, errors?: any) {
        super(message, errorCode, 401, errors);
    }
}

// Forbidden (403) - Problèmes d'autorisation (permissions)
export class ForbiddenException extends HttpException {
    constructor(message: string, errorCode: ErrorCode, errors?: any) {
        super(message, errorCode, 403, errors);
    }
}

// Validation (422) - Erreurs de validation Zod spécifiques
export class ValidationException extends HttpException {
    constructor(errors: any, message: string = "Erreur de validation des données d'entrée.", errorCode: ErrorCode = ErrorCode.VALIDATION_ERROR) {
        super(message, errorCode, 422, errors);
    }
}

// Internal Server Error (500)
export class InternalException extends HttpException {
    constructor(message: string = "Une erreur interne du serveur est survenue.", errorCode: ErrorCode = ErrorCode.INTERNAL_SERVER_ERROR, errors?: any) {
        super(message, errorCode, 500, errors);
    }
}