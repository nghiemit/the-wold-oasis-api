import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, Matches } from 'class-validator';

export class UpdateGuestDto {
  @ApiProperty({ 
    description: 'The full legal name of the guest.',
    required: false,
    example: 'John Doe' 
  })
  @IsOptional()
  @IsString()
  fullName?: string;

  @ApiProperty({ 
    description: 'A unique identifier from the guest\'s national identity document (3-15 alphanumeric characters).',
    required: false, 
    example: 'A12345678'
  })
  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-Z0-9]{3,15}$/, { message: 'Please provide a valid nationalID' })
  nationalID?: string;

  @ApiProperty({ 
    description: 'The country of citizenship of the guest.',
    required: false,
    example: 'United States'
  })
  @IsOptional()
  @IsString()
  nationality?: string;

  @ApiProperty({ 
    description: 'URL to the flag image representating the guest\'s nationality.',
    required: false,
    example: 'https://flagcdn.com/us.svg'
  })
  @IsOptional()
  @IsString()
  countryFlag?: string;
}
