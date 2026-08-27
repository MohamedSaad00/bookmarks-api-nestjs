import { UserRole } from '../Schema/userSchema';

export class CreateUserDto {
  name: string;
  email: string;
  password?: string;
  role?: UserRole;
}