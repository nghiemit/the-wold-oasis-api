import { Module } from '@nestjs/common';
import { CommandModule } from 'nestjs-command';
import { SeederCommand } from './seeder.command';
import { DatabaseModule } from '../../database/database.module';
import { UsersModule } from '../../modules/users/users.module';
import { GuestsModule } from '../../modules/guests/guests.module';
import { CabinsModule } from '../../modules/cabins/cabins.module';
import { BookingsModule } from '../../modules/bookings/bookings.module';
import { SettingsModule } from '../../modules/settings/settings.module';

@Module({
  imports: [
    CommandModule, 
    DatabaseModule,
    UsersModule,
    GuestsModule,
    CabinsModule,
    BookingsModule,
    SettingsModule,
  ],
  providers: [SeederCommand],
  exports: [SeederCommand],
})
export class SeedModule {}
