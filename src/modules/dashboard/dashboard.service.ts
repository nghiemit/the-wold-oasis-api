import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking, BookingDocument } from '../../database/schemas/booking.schema';
import { Controller, Get, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Injectable()
export class DashboardService {
  constructor(@InjectModel(Booking.name) private bookingModel: Model<BookingDocument>) {}

  async getStats(lastDays: number): Promise<any> {
    const today = new Date();
    const startDate = new Date();
    startDate.setDate(today.getDate() - lastDays);

    const filter = {
      createdAt: {
        $gte: startDate,
        $lte: today,
      },
    };

    const bookings = await this.bookingModel.find(filter).populate('guests').populate('cabins').exec();
    
    const numBookings = bookings.length;
    const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);
    const checkins = bookings.filter((b) => b.status === 'checked-in').length;
    
    // Very simplified occupancy calculation for demonstration
    // Usually occupancy depends on total cabins over time period. Assuming fixed cabins = 5.
    const totalNights = bookings.reduce((acc, cur) => acc + cur.numNights, 0);
    const occupancyRate = totalNights / (lastDays * 5); 

    return {
      numBookings,
      sales,
      checkins,
      occupancyRate,
      recentBookings: bookings,
    };
  }
}

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'employee')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get KPI statistics (Admin)' })
  @ApiQuery({ name: 'days', required: false, type: 'number', description: 'Past N days to fetch stats for' })
  getStats(@Query('days') days?: number) {
    const defaultDays = days ? Number(days) : 30;
    return this.dashboardService.getStats(defaultDays);
  }
}
