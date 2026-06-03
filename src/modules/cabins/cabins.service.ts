import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cabin, CabinDocument } from '../../database/schemas/cabin.schema';
import { CreateCabinDto, UpdateCabinDto } from './dto/cabins.dtos';

@Injectable()
export class CabinsService {
  constructor(@InjectModel(Cabin.name) private cabinModel: Model<CabinDocument>) {}

  async create(createCabinDto: CreateCabinDto): Promise<Cabin> {
    const createdCabin = new this.cabinModel(createCabinDto);
    return createdCabin.save();
  }

  async findAll(): Promise<Cabin[]> {
    return this.cabinModel.find().exec();
  }

  async findOne(id: string): Promise<Cabin> {
    const cabin = await this.cabinModel.findById(id).exec();
    if (!cabin) throw new NotFoundException('Cabin not found');
    return cabin;
  }

  async update(id: string, updateCabinDto: UpdateCabinDto): Promise<Cabin> {
    const updatedCabin = await this.cabinModel
      .findByIdAndUpdate(id, updateCabinDto, { new: true })
      .exec();
    if (!updatedCabin) throw new NotFoundException('Cabin not found');
    return updatedCabin;
  }

  async remove(id: string): Promise<Cabin> {
    const deletedCabin = await this.cabinModel.findByIdAndDelete(id).exec();
    if (!deletedCabin) throw new NotFoundException('Cabin not found');
    return deletedCabin;
  }
}
