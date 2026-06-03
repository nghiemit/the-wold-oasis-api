import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ 
    description: 'The email address of the administrative user/employee.',
    example: 'admin@example.com' 
  })
  @IsEmail()
  email: string;

  @ApiProperty({ 
    description: 'The password for the account.',
    example: 'password123'
  })
  @IsString()
  password: string;
}
