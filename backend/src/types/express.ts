import { Request, Response } from 'express';
export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}
