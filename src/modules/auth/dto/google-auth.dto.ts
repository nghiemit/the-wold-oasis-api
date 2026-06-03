import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class GoogleAuthDto {
  @ApiProperty({ 
    description: 'The ID Token received from Google after a successful client-side authentication.',
    example: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjY3...' 
  })
  @IsString()
  @IsNotEmpty()
  idToken: string;

  @ApiProperty({ 
    description: 'The email address associated with the Google account. Used as a fallback if not present in the token.',
    example: 'guest@example.com', 
    required: false 
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ 
    description: 'The full name of the user from Google. Used to create the guest profile.',
    example: 'John Doe',
    required: false 
  })
  @IsOptional()
  @IsString()
  fullName?: string;
}
