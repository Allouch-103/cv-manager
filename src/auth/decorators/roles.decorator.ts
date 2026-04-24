import { SetMetadata } from '@nestjs/common';

// Custom decorator to set required roles on a route
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);