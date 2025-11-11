
import jwt, { type SignOptions } from 'jsonwebtoken';
import { JWT_SECRET } from '../config/index.js';
import type { StringValue } from 'ms';

export const signToken = (payload: object, expiresIn: string = '1h') => {
    const options: SignOptions = {
        expiresIn: expiresIn as StringValue
    };
  return jwt.sign(payload, JWT_SECRET, options);
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET);
};