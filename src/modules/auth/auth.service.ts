import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { OAuth2Client } from 'google-auth-library';
import { UsersService } from '../users/users.service';
import { GuestsService } from '../guests/guests.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { GoogleAuthDto } from './dto/google-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private guestsService: GuestsService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateAdminUser(loginDto: LoginDto): Promise<any> {
    const user = await this.usersService.findByEmailForAuth(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const { password, ...result } = user.toObject();
    return result;
  }

  async adminLogin(user: any) {
    const payload = { email: user.email, sub: user._id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async adminRegister(registerDto: RegisterDto) {
    const user = await this.usersService.create(registerDto);
    return this.adminLogin(user);
  }

  async guestGoogleAuth(googleAuthDto: GoogleAuthDto) {
    const client = new OAuth2Client(this.configService.get('GOOGLE_CLIENT_ID'));
    
    let payload;
    try {
      const ticket = await client.verifyIdToken({
        idToken: googleAuthDto.idToken,
        audience: this.configService.get('GOOGLE_CLIENT_ID'),
      });
      payload = ticket.getPayload();
    } catch (error) {
      throw new UnauthorizedException('Invalid Google token');
    }

    const email = payload.email || googleAuthDto.email;
    const fullName = payload.name || googleAuthDto.fullName;

    if (!email) {
      throw new UnauthorizedException('Could not extract email from Google token');
    }

    let guest = await this.guestsService.findByEmail(email);
    if (!guest) {
      guest = await this.guestsService.create({
        email,
        fullName,
      });
    }

    if (!guest) {
      throw new UnauthorizedException('Could not authenticate guest');
    }

    const jwtPayload = { email: guest.email, sub: guest._id, role: 'guest' };
    return {
      access_token: this.jwtService.sign(jwtPayload),
      guest,
    };
  }
}
