import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { differenceInDays } from 'date-fns';
import { Booking, BookingDocument } from '../../database/schemas/booking.schema';
import { Cabin, CabinDocument } from '../../database/schemas/cabin.schema';
import { CreateBookingDto, UpdateBookingDto } from './dto/bookings.dtos';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    @InjectModel(Cabin.name) private cabinModel: Model<CabinDocument>,
  ) {}

  async create(guestId: string, createBookingDto: CreateBookingDto): Promise<Booking> {
    const cabin = await this.cabinModel.findById(createBookingDto.cabinId);
    if (!cabin) {
      throw new NotFoundException('Cabin not found');
    }

    const startDate = new Date(createBookingDto.startDate);
    const endDate = new Date(createBookingDto.endDate);
    const numNights = differenceInDays(endDate, startDate);
    
    // Simplistic pricing calculation based on frontend requirements
    const cabinPrice = numNights * (cabin.regularPrice - cabin.discount);
    const extrasPrice = 0; // Handled per-booking update later if Breakfast is added
    const totalPrice = cabinPrice + extrasPrice;

    const createdBooking = new this.bookingModel({
      ...createBookingDto,
      guests: guestId,
      cabins: createBookingDto.cabinId,
      numNights,
      cabinPrice,
      extrasPrice,
      totalPrice,
      status: 'unconfirmed',
      isPaid: false,
      hasBreakfast: false,
    });
    
    return createdBooking.save();
  }

  async findAll(
    filterOptions: any = {},
    sortField?: string,
    sortDirection: string = 'desc',
    page: number = 1,
    pageSize: number = 10,
  ): Promise<{ data: Booking[]; count: number }> {
    const query = this.bookingModel
      .find(filterOptions)
      .populate('guests')
      .populate('cabins');

    if (sortField) {
      query.sort({ [sortField]: sortDirection === 'asc' ? 1 : -1 });
    } else {
      query.sort({ createdAt: -1 });
    }

    const skip = (page - 1) * pageSize;
    query.skip(skip).limit(pageSize);

    const data = await query.exec();
    const count = await this.bookingModel.countDocuments(filterOptions).exec();
    return { data, count };
  }

  async findByGuestId(guestId: string): Promise<Booking[]> {
    return this.bookingModel
      .find({ guests: guestId })
      .populate('cabins')
      .sort({ startDate: 1 })
      .exec();
  }

  async findOne(id: string): Promise<Booking> {
    const booking = await this.bookingModel
      .findById(id)
      .populate('guests')
      .populate('cabins')
      .exec();
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async update(id: string, updateBookingDto: UpdateBookingDto): Promise<Booking> {
    const updatedBooking = await this.bookingModel
      .findByIdAndUpdate(id, updateBookingDto, { new: true })
      .exec();
    if (!updatedBooking) throw new NotFoundException('Booking not found');
    return updatedBooking;
  }

  async remove(id: string, guestId?: string): Promise<Booking> {
    // If guestId is provided, ensure they only delete their own
    const query = guestId ? { _id: id, guests: guestId } : { _id: id };
    const deletedBooking = await this.bookingModel.findOneAndDelete(query).exec();
    
    if (!deletedBooking) throw new NotFoundException('Booking not found or not authorized');
    return deletedBooking;
  }
  async findByCabinId(cabinId: string): Promise<Booking[]> {
    return this.bookingModel.find({ cabins: cabinId }).exec();
  }
}
