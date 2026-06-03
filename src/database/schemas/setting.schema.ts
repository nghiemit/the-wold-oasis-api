import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SettingDocument = Setting & Document;

@Schema({ timestamps: true })
export class Setting {
  @Prop({ default: '1' })
  _id: string;

  @Prop()
  minBookingLength: number;

  @Prop()
  maxBookingLength: number;

  @Prop()
  maxGuestsPerBooking: number;

  @Prop()
  breakfastPrice: number;
}

export const SettingSchema = SchemaFactory.createForClass(Setting);
