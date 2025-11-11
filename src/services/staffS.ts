// src/services/staff.service.ts
import { prisma } from '../db/index.js';
import { hashSync, compareSync } from 'bcrypt';
import { signToken } from '../utils/jwt.js';
import { ConflictException, NotFoundException, UnauthorizedException, ErrorCode } from '../exceptions/index.js';
import type { Staff } from '@prisma/client';

export const registerStaff = async (staffData: Omit<Staff, 'id' | 'createdAt' | 'updatedAt' | 'isActive'>) => {
  const existingStaff = await prisma.staff.findUnique({ where: { email: staffData.email } });
  if (existingStaff) {
    throw new ConflictException('Staff with this email already exists', ErrorCode.STAFF_ALREADY_EXISTS);
  }

  const hashedPassword = hashSync(staffData.password, 10);
  
  const newStaff = await prisma.staff.create({
    data: {
      ...staffData,
      password: hashedPassword,
    },
  });

  const { password, ...staffToReturn } = newStaff;
  const token = signToken({ staffId: newStaff.id, role: newStaff.role });
  
  return { user: staffToReturn, token };
};

export const loginStaff = async (email: string, pass: string) => {
    const staff = await prisma.staff.findUnique({ where: { email } });
    if (!staff) {
        throw new NotFoundException('Staff not found', ErrorCode.STAFF_NOT_FOUND);
    }

    const isPasswordCorrect = compareSync(pass, staff.password);
    if (!isPasswordCorrect) {
        throw new UnauthorizedException('Invalid credentials', ErrorCode.INCORRECT_CREDENTIALS);
    }

    const { password, ...staffToReturn } = staff;
    const token = signToken({ staffId: staff.id, role: staff.role });

    return { user: staffToReturn, token };
}