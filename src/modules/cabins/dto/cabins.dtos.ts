import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, Min, IsNotEmpty } from 'class-validator';

export class CreateCabinDto {
  @ApiProperty({ 
    description: 'The display name of the cabin.',
    example: 'Cabin 001' 
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ 
    description: 'The maximum number of guests that can stay in the cabin.',
    minimum: 1,
    example: 4 
  })
  @IsNumber()
  @Min(1)
  maxCapacity: number;

  @ApiProperty({ 
    description: 'The nightly rate for the cabin (before discount).',
    minimum: 1,
    example: 350 
  })
  @IsNumber()
  @Min(1)
  regularPrice: number;

  @ApiProperty({ 
    description: 'The discount amount per night (subtracted from regularPrice).',
    required: false, 
    default: 0,
    example: 50 
  })
  @IsOptional()
  @IsNumber()
  discount?: number = 0;

  @ApiProperty({ 
    description: 'A detailed description of the cabin features and amenities.',
    example: 'Luxury wooden cabin with forest view and private sauna.' 
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ 
    description: 'The URL path to the cabin image.',
    required: false,
    example: 'http://localhost:3000/uploads/cabin-123.jpg'
  })
  @IsOptional()
  @IsString()
  image?: string;
}

export class UpdateCabinDto extends PartialType(CreateCabinDto) {}
