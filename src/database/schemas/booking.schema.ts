import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BookingDocument = Booking & Document;

@Schema({ 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})
export class Booking {
  @Prop({ type: Types.ObjectId, ref: 'Guest', required: true })
  guests: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Cabin', required: true })
  cabins: Types.ObjectId;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop()
  numNights: number;

  @Prop({ required: true, min: 1 })
  numGuests: number;

  @Prop()
  cabinPrice: number;

  @Prop({ default: 0 })
  extrasPrice: number;

  @Prop()
  totalPrice: number;

  @Prop({ enum: ['unconfirmed', 'checked-in', 'checked-out'], default: 'unconfirmed' })
  status: string;

  @Prop({ default: false })
  hasBreakfast: boolean;

  @Prop({ default: false })
  isPaid: boolean;

  @Prop({ maxlength: 500 })
  observations: string;
}

export const BookingSchema = SchemaFactory.createForClass(Booking);
