import { IsString, IsEmail } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Le nom d’utilisateur est obligatoire et doit être une chaîne de caractères.' })
  username: string;

  @IsEmail({}, { message: 'L’email doit être valide et est obligatoire.' })
  email: string;
}
