import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ 
    description: 'The full name of the new administrative user.',
    example: 'Alice Johnson'
  })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ 
    description: 'The email address for the new account.',
    example: 'newuser@example.com' 
  })
  @IsEmail()
  email: string;

  @ApiProperty({ 
    description: 'The password for the account (minimum 8 characters).',
    minLength: 8,
    example: 'secret123'
  })
  @IsString()
  @MinLength(8)
  password: string;
}
