import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, Min } from 'class-validator';

export class UpdateSettingDto {
  @ApiProperty({ 
    description: 'The minimum number of nights allowed for a single booking.',
    required: false, 
    default: 3,
    example: 3
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  minBookingLength?: number = 3;

  @ApiProperty({ 
    description: 'The maximum number of nights allowed for a single booking.',
    required: false, 
    default: 90,
    example: 30
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  maxBookingLength?: number = 90;

  @ApiProperty({ 
    description: 'The maximum number of guests permitted per cabin booking.',
    required: false, 
    default: 10,
    example: 8
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  maxGuestsPerBooking?: number = 10;

  @ApiProperty({ 
    description: 'The fixed price charged per person for breakfast service.',
    required: false, 
    default: 15,
    example: 20
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  breakfastPrice?: number = 15;
}
