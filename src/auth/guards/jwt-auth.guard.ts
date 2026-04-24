import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// This guard uses our JWT strategy to protect routes
// Just extend AuthGuard('jwt') - Passport handles everything!
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}