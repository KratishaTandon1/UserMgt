import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types/express';
export declare const authenticate: (req: AuthRequest, res: Response, next: NextFunction) => void;
export declare const authorizeRoles: (...roles: string[]) => (req: AuthRequest, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.middleware.d.ts.map