import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateLoginDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(4)
  password: string;
}
