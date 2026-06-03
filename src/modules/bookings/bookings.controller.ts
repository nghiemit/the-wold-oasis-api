import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Query, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { CreateBookingDto, UpdateBookingDto } from './dto/bookings.dtos';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc',
}

export enum BookingSortField {
  START_DATE = 'startDate',
  END_DATE = 'endDate',
  TOTAL_PRICE = 'totalPrice',
  NUM_NIGHTS = 'numNights',
  NUM_GUESTS = 'numGuests',
  CREATED_AT = 'createdAt',
}

@ApiTags('Bookings')
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get('cabin/:cabinId/booked-dates')
  @ApiOperation({ summary: 'Get all booked dates for a specific cabin' })
  async getBookedDates(@Param('cabinId') cabinId: string) {
    return this.bookingsService.findByCabinId(cabinId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new booking (Guest)' })
  create(@Req() req, @Body() createBookingDto: CreateBookingDto) {
    // Determine guest ID either strictly from the JWT Token subject payload
    const guestId = req.user.role === 'guest' ? req.user.userId : null;
    if (!guestId) {
       throw new ForbiddenException("Only guests can currently create bookings directly via this endpoint.");
    }
    return this.bookingsService.create(guestId, createBookingDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Roles('admin', 'employee')
  @ApiOperation({ summary: 'List all bookings (Admin)' })
  @ApiQuery({ name: 'status', required: false, enum: ['unconfirmed', 'checked-in', 'checked-out'] })
  @ApiQuery({ name: 'sortField', required: false, enum: BookingSortField, description: 'Field to sort by' })
  @ApiQuery({ name: 'sortDirection', required: false, enum: SortDirection, description: 'Sort direction' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'pageSize', required: false, type: Number })
  findAll(
    @Query('status') status?: string,
    @Query('sortField') sortField: BookingSortField = BookingSortField.START_DATE,
    @Query('sortDirection') sortDirection: SortDirection = SortDirection.DESC,
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 10,
  ) {
    const filter = status ? { status } : {};
    return this.bookingsService.findAll(filter, sortField, sortDirection, page, pageSize);
  }

  @Get('guest')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current guest\'s bookings' })
  findGuestBookings(@Req() req) {
    return this.bookingsService.findByGuestId(req.user.userId);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get a specific booking' })
  findOne(@Param('id') id: string) {
    return this.bookingsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a booking' })
  update(@Param('id') id: string, @Body() updateBookingDto: UpdateBookingDto) {
    return this.bookingsService.update(id, updateBookingDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a booking' })
  remove(@Req() req, @Param('id') id: string) {
    // If admin, they can delete any. If guest, they can only delete their own.
    const guestIdForSafety = req.user.role === 'guest' ? req.user.userId : undefined;
    return this.bookingsService.remove(id, guestIdForSafety);
  }
}
