import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../users/Schema/userSchema';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: any[]) => SetMetadata(ROLES_KEY, roles);
