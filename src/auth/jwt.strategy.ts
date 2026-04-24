import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { Request } from 'express';
import { User } from '../user/entities/user.entity';

export const JWT_SECRET = 'your-secret-key';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {
    super({
      // Extract token from either "Authorization: Bearer <token>" or "auth-user" header
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        (req: Request) => req?.headers?.['auth-user'] as string,
      ]),
      ignoreExpiration: false,  // Reject expired tokens
      secretOrKey: JWT_SECRET,
    });
  }

  // This method is called after token signature is verified
  // The "payload" is the decoded token data
  async validate(payload: { sub?: number; userId?: number; username?: string; role?: string }) {
    const userId = payload.sub ?? payload.userId;

    if (!userId) {
      throw new UnauthorizedException('Invalid token payload');
    }

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('User no longer exists');
    }

    // Whatever we return here is attached to req.user
    return user;
  }
}