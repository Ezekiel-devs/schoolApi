
import dotenv from 'dotenv';
dotenv.config(); 

export const JWT_SECRET = process.env.JWT_SECRET!; // Le '!' affirme que cette variable existera
export const PORT = process.env.PORT || 3000;






