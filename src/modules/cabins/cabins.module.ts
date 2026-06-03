import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CabinsService } from './cabins.service';
import { CabinsController } from './cabins.controller';
import { Cabin, CabinSchema } from '../../database/schemas/cabin.schema';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Cabin.name, schema: CabinSchema }]),
    CloudinaryModule,
  ],
  controllers: [CabinsController],
  providers: [CabinsService],
  exports: [CabinsService, MongooseModule],
})
export class CabinsModule {}
