// src/schema/staff.schema.ts
import { z } from 'zod';
import { Gender, Role } from '@prisma/client'; // On importera depuis @prisma/client si on suit la config standard


export const RegisterStaffSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string(),
    lastName: z.string(),
    birthdate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Birthdate must be in YYYY-MM-DD format" }), // On attend une date au format ISO string
    gender: z.nativeEnum(Gender),
    role: z.nativeEnum(Role).optional(), // Le rôle est optionnel, TEACHER par défaut
  }),
});

export const LoginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string(),
  }),
});


export const UpdateProfileSchema = z.object({
  body: z.object({
    firstName: z.string().min(2).optional(),
    lastName: z.string().min(2).optional(),
    phone: z.string().nullable().optional(), // .nullable() permet d'envoyer `null` pour effacer le champ
    address: z.string().nullable().optional(),
    birthdate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Birthdate must be in YYYY-MM-DD format" }), // On attend une date au format ISO string
    gender: z.nativeEnum(Gender),
  }).partial(), // .partial() rend tous les champs de l'objet optionnels
});

// ---  changement de rôle par un Superadmin ---
// tableau contenant les valeurs de l'enum pour la validation
const roleValues = Object.values(Role);

export const ChangeRoleSchema = z.object({
  params: z.object({
    id: z.string().cuid({ message: 'Invalid user ID format' }),
  }),
  body: z.object({
    role: z.string() // ÉTAPE 1: On valide d'abord que 'role' est une chaîne de caractères.
      // ÉTAPE 2: On ajoute une validation personnalisée avec .refine()
      .refine(
        (value) => roleValues.includes(value as Role), // La fonction de validation
        {
          message: `Invalid role specified. Must be one of: ${roleValues.join(', ')}`, // Le message d'erreur
        }
      )
      // ÉTAPE 3: (Optionnel mais propre) On transforme la chaîne validée en type Role.
      .transform(value => value as Role),
  }),
});

export const StaffIdParamSchema = z.object({
  params: z.object({
    id: z.string().cuid({ message: 'Invalid staff ID format' }),
  }),
});