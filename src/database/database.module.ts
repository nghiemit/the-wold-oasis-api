import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema';
import { Guest, GuestSchema } from './schemas/guest.schema';
import { Cabin, CabinSchema } from './schemas/cabin.schema';
import { Booking, BookingSchema } from './schemas/booking.schema';
import { Setting, SettingSchema } from './schemas/setting.schema';

@Global()
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Guest.name, schema: GuestSchema },
      { name: Cabin.name, schema: CabinSchema },
      { name: Booking.name, schema: BookingSchema },
      { name: Setting.name, schema: SettingSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
