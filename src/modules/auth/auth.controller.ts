import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { GoogleAuthDto } from './dto/google-auth.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('admin/register')
  @ApiOperation({ summary: 'Register a new admin/employee user' })
  async adminRegister(@Body() registerDto: RegisterDto) {
    return this.authService.adminRegister(registerDto);
  }

  @Post('admin/login')
  @ApiOperation({ summary: 'Login for admin/employee users' })
  async adminLogin(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateAdminUser(loginDto);
    return this.authService.adminLogin(user);
  }

  @Post('guest/google')
  @ApiOperation({ summary: 'Login/Register flow for website guests using NextAuth and Google' })
  async guestGoogleAuth(@Body() googleAuthDto: GoogleAuthDto) {
    return this.authService.guestGoogleAuth(googleAuthDto);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('profile')
  @ApiOperation({ summary: 'Test endpoint to verify JWT token and get payload' })
  getProfile(@Request() req) {
    return req.user;
  }
}
