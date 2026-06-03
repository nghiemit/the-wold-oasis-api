import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type GuestDocument = Guest & Document;

@Schema({ 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})
export class Guest {
  @Prop({ required: true })
  fullName: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ default: '' })
  nationalID: string;

  @Prop({ default: '' })
  nationality: string;

  @Prop({ default: '' })
  countryFlag: string;
}

export const GuestSchema = SchemaFactory.createForClass(Guest);
