import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CabinDocument = Cabin & Document;

@Schema({ 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})
export class Cabin {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop({ required: true, min: 1 })
  maxCapacity: number;

  @Prop({ required: true, min: 1 })
  regularPrice: number;

  @Prop({ default: 0 })
  discount: number;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  image: string;
}

export const CabinSchema = SchemaFactory.createForClass(Cabin);
