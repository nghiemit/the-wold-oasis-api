import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { User, UserDocument } from '../../database/schemas/user.schema';
import { Guest, GuestDocument } from '../../database/schemas/guest.schema';
import { Cabin, CabinDocument } from '../../database/schemas/cabin.schema';
import { Booking, BookingDocument } from '../../database/schemas/booking.schema';
import { Setting, SettingDocument } from '../../database/schemas/setting.schema';

@Injectable()
export class SeederCommand {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Guest.name) private guestModel: Model<GuestDocument>,
    @InjectModel(Cabin.name) private cabinModel: Model<CabinDocument>,
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    @InjectModel(Setting.name) private settingModel: Model<SettingDocument>,
  ) {}

  @Command({ command: 'seed:run', describe: 'Seed the database' })
  async seed() {
    console.log('Clearing existing data...');
    await this.userModel.deleteMany({});
    await this.guestModel.deleteMany({});
    await this.cabinModel.deleteMany({});
    await this.bookingModel.deleteMany({});
    await this.settingModel.deleteMany({});

    console.log('Seeding settings...');
    await this.settingModel.create({
      _id: '1',
      minBookingLength: 3,
      maxBookingLength: 90,
      maxGuestsPerBooking: 10,
      breakfastPrice: 15,
    });

    console.log('Seeding admin user...');
    const hashedPassword = await bcrypt.hash('password123', 10);
    const admin = await this.userModel.create({
      fullName: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
    });

    console.log('Seeding mock cabins...');
    const cabin001 = await this.cabinModel.create({
      name: '001',
      maxCapacity: 2,
      regularPrice: 250,
      discount: 0,
      description: 'Discover the ultimate luxury getaway for couples in the cozy wooden cabin 001. Nestled in a beautiful pine forest, this cabin offers a secluded and intimate space for you and your partner.',
      image: 'https://dclaevbcqixfuwqumflj.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg',
    });
    const cabin002 = await this.cabinModel.create({
      name: '002',
      maxCapacity: 4,
      regularPrice: 350,
      discount: 25,
      description: 'Experience the magic of the woods in cabin 002. Perfect for a family of up to 4, this cabin comes equipped with two queen beds, a kitchenette, and an outdoor fire pit.',
      image: 'https://dclaevbcqixfuwqumflj.supabase.co/storage/v1/object/public/cabin-images/cabin-002.jpg',
    });

    console.log('Seeding guests...');
    const guest1 = await this.guestModel.create({
      fullName: 'John Doe',
      email: 'johndoe@example.com',
      nationalID: '12345678',
      nationality: 'USA',
    });
    const guest2 = await this.guestModel.create({
      fullName: 'Jane Smith',
      email: 'janesmith@example.com',
      nationalID: '87654321',
      nationality: 'UK',
    });

    console.log('Seeding mock bookings...');
    // Create a new booking checking in tomorrow
    const tStart = new Date();
    tStart.setDate(tStart.getDate() + 1);
    const tEnd = new Date(tStart);
    tEnd.setDate(tEnd.getDate() + 5);

    await this.bookingModel.create({
      guests: guest1._id,
      cabins: cabin001._id,
      startDate: tStart,
      endDate: tEnd,
      numNights: 5,
      numGuests: 2,
      cabinPrice: 5 * 250,
      extrasPrice: 0,
      totalPrice: 1250,
      status: 'unconfirmed',
      hasBreakfast: false,
      isPaid: false,
    });

    // Create a past booking
    const pStart = new Date();
    pStart.setDate(pStart.getDate() - 10);
    const pEnd = new Date(pStart);
    pEnd.setDate(pEnd.getDate() + 2);

    await this.bookingModel.create({
      guests: guest2._id,
      cabins: cabin002._id,
      startDate: pStart,
      endDate: pEnd,
      numNights: 2,
      numGuests: 4,
      cabinPrice: 2 * (350 - 25),
      extrasPrice: 30, // 15 breakfast * 2 guests
      totalPrice: 2 * (350 - 25) + 30,
      status: 'checked-out',
      hasBreakfast: true,
      isPaid: true,
    });

    console.log('Database seeded successfully!');
  }
}
