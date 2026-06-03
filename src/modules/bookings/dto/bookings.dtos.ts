import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, Min, IsBoolean, MaxLength, IsMongoId, IsDateString, IsIn } from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({ 
    description: 'The unique Mongoose ID of the cabin being booked.',
    example: '659d1a2b3c4d5e6f7a8b9c0d'
  })
  @IsMongoId()
  cabinId: string;

  @ApiProperty({ 
    description: 'The check-in date for the booking (ISO 8601 string).',
    example: '2026-06-01T00:00:00.000Z'
  })
  @IsDateString()
  startDate: string;

  @ApiProperty({ 
    description: 'The check-out date for the booking (ISO 8601 string).',
    example: '2026-06-07T00:00:00.000Z'
  })
  @IsDateString()
  endDate: string;

  @ApiProperty({ 
    description: 'The number of guests staying in the cabin.',
    minimum: 1,
    example: 2
  })
  @IsNumber()
  @Min(1)
  numGuests: number;

  @ApiProperty({ 
    description: 'Additional notes or special requests for the booking.',
    required: false, 
    maxLength: 500,
    example: 'Need a crib for a baby.' 
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  observations?: string;
  
  // Note: Guest ID is inferred from JWT Token, so not in DTO.
}

export class UpdateBookingDto {
  @ApiProperty({ 
    description: 'The current status of the booking.',
    required: false, 
    enum: ['unconfirmed', 'checked-in', 'checked-out'], 
    default: 'unconfirmed' 
  })
  @IsOptional()
  @IsIn(['unconfirmed', 'checked-in', 'checked-out'])
  status?: string = 'unconfirmed';

  @ApiProperty({ 
    description: 'Whether the booking has been paid for.',
    required: false, 
    default: false 
  })
  @IsOptional()
  @IsBoolean()
  isPaid?: boolean = false;

  @ApiProperty({ 
    description: 'Whether the guests have requested breakfast service.',
    required: false, 
    default: false 
  })
  @IsOptional()
  @IsBoolean()
  hasBreakfast?: boolean = false;

  @ApiProperty({ 
    description: 'Updates to special requests or notes.',
    required: false,
    example: 'Guest requested late check-in.'
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  observations?: string;

  @ApiProperty({ 
    description: 'Updated number of guests.',
    required: false, 
    minimum: 1,
    example: 3 
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  numGuests?: number;

  @ApiProperty({ 
    description: 'The price for additional services (e.g., breakfast).',
    required: false,
    example: 105 
  })
  @IsOptional()
  @IsNumber()
  extrasPrice?: number;

  @ApiProperty({ 
    description: 'The total price for the booking, including cabin and extras.',
    required: false,
    example: 1250 
  })
  @IsOptional()
  @IsNumber()
  totalPrice?: number;
}
