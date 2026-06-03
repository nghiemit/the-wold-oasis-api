import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Guest, GuestDocument } from '../../database/schemas/guest.schema';

@Injectable()
export class GuestsService {
  constructor(@InjectModel(Guest.name) private guestModel: Model<GuestDocument>) {}

  async create(guestData: Partial<Guest>): Promise<GuestDocument> {
    const createdGuest = new this.guestModel(guestData);
    return createdGuest.save();
  }

  async findAll(): Promise<Guest[]> {
    return this.guestModel.find().exec();
  }

  async findByEmail(email: string): Promise<GuestDocument | null> {
    return this.guestModel.findOne({ email }).exec();
  }

  async findById(id: string): Promise<GuestDocument> {
    const guest = await this.guestModel.findById(id).exec();
    if (!guest) throw new NotFoundException('Guest not found');
    return guest;
  }

  async update(id: string, updateData: Partial<Guest>): Promise<GuestDocument> {
    const guest = await this.guestModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    if (!guest) throw new NotFoundException('Guest not found');
    return guest;
  }
}
