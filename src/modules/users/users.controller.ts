import { Controller, Get, Patch, Body, UseGuards, Req, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current administrative user details' })
  async getMe(@Req() req) {
    // The JwtStrategy attaches { userId, email, role } to req.user
    const user = await this.usersService.findById(req.user.userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current administrative user details' })
  async updateMe(@Req() req, @Body() updateProfileDto: UpdateProfileDto) {
    const updatedUser = await this.usersService.updateMe(req.user.userId, updateProfileDto);
    if (!updatedUser) throw new NotFoundException('User not found');
    return updatedUser;
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'employee')
  @ApiOperation({ summary: 'List all administrative users' })
  async findAll() {
    return this.usersService.findAll();
  }
}
