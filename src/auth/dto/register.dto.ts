import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()  // Must be valid email format
  email: string;

  @IsString()
  @MinLength(6)  // Minimum 6 characters
  password: string;
}