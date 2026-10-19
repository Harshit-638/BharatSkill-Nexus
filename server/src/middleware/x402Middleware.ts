import { Request, Response, NextFunction } from 'express';

/**
 * Standard x402 Express Middleware (Archived / Pass-through)
 * In the BharatSkill Nexus College Mini-Project Edition, payment gates are removed.
 * Requests pass through transparently.
 */
export const requireX402Payment = (_serviceId: string) => {
  return (_req: Request, _res: Response, next: NextFunction): void => {
    next();
  };
};
