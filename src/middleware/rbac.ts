import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';

export const requirePermission = (...requiredPermissions: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    const userPermissions = req.user.permissions || [];
    const hasWildcard = userPermissions.includes('*');
    const hasPermission = requiredPermissions.some((perm) =>
      userPermissions.some(
        (p) => p === perm || p.startsWith(perm.replace(/\..*$/, '.')) || p === `*.${perm}`
      )
    );

    if (hasWildcard || hasPermission) {
      next();
    } else {
      res.status(403).json({ error: 'Insufficient permissions' });
    }
  };
};