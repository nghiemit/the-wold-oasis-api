import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, MinLength } from 'class-validator';

export class UpdateProfileDto {
  @ApiProperty({ 
    description: 'The updated full name for the administrative user.',
    required: false, 
    example: 'John Doe' 
  })
  @IsOptional()
  @IsString()
  fullName?: string;

  @ApiProperty({ 
    description: 'The URL to the user\'s new profile avatar image.',
    required: false, 
    example: 'https://example.com/avatar.jpg' 
  })
  @IsOptional()
  @IsString()
  avatar?: string;

  @ApiProperty({ 
    description: 'The new password for the account (minimum 8 characters).',
    required: false, 
    minLength: 8, 
    example: 'newpassword123' 
  })
  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;
}
