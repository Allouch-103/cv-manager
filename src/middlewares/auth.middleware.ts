import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import { verify } from 'jsonwebtoken';

// Extend Express Request to add our custom userId property
declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

const JWT_SECRET = 'your-secret-key';  // In production, use environment variables!

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  
  use(req: Request, res: Response, next: NextFunction) {
    // Get token from either 'auth-user' or Authorization: Bearer <token>
    const authUserToken = req.headers['auth-user'] as string | undefined;
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ')
      ? authHeader.slice(7)
      : undefined;
    const token = authUserToken ?? bearerToken;

    // If no token, throw 401 Unauthorized
    if (!token) {
      throw new UnauthorizedException('No authentication token provided');
    }

    try {
      // Decode and verify the token
      const decoded = verify(token, JWT_SECRET) as { userId?: number; sub?: number };
      const userId = decoded.userId ?? decoded.sub;

      // Check if userId exists in the token
      if (!userId) {
        throw new UnauthorizedException('Invalid token: no userId');
      }

      // Inject userId into the request object
      // Now controllers can access req.userId
      req.userId = userId;

      // Continue to the next middleware or controller
      next();
      
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}