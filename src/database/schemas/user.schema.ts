import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})
export class User {
  @Prop({ required: true })
  fullName: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true, select: false }) // Password hidden by default
  password: string;

  @Prop({ default: '' })
  avatar: string;

  @Prop({ enum: ['admin', 'employee'], default: 'employee' })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
