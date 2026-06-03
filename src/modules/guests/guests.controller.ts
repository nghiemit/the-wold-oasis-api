import { Controller, Get, Patch, Body, UseGuards, Req, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { GuestsService } from './guests.service';
import { UpdateGuestDto } from './dto/update-guest.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Guests')
@Controller('guests')
export class GuestsController {
  constructor(private readonly guestsService: GuestsService) {}

  @Get('email/:email')
  @ApiOperation({ summary: 'Check if guest exists by email (used by NextAuth)' })
  @ApiParam({ name: 'email', type: 'string' })
  async getGuestByEmail(@Param('email') email: string) {
    return this.guestsService.findByEmail(email);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'employee')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List all guests (Admin only)' })
  async getAllGuests() {
    return this.guestsService.findAll();
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current guest profile' })
  async getMe(@Req() req) {
    // Both Admin/Staff and Guest can log in this system. 
    // Usually only guests call this endpoint based on frontend
    return this.guestsService.findById(req.user.userId);
  }

  @Patch('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update current guest profile' })
  async updateMe(@Req() req, @Body() updateGuestDto: UpdateGuestDto) {
    return this.guestsService.update(req.user.userId, updateGuestDto);
  }
}
