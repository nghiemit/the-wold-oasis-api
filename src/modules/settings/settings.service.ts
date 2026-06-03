import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Setting, SettingDocument } from '../../database/schemas/setting.schema';
import { UpdateSettingDto } from './dto/settings.dtos';
import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Injectable()
export class SettingsService {
  constructor(@InjectModel(Setting.name) private settingModel: Model<SettingDocument>) {}

  async getSettings(): Promise<Setting> {
    const settings = await this.settingModel.findById('1').exec();
    if (!settings) throw new NotFoundException('Settings not found');
    return settings;
  }

  async updateSettings(updateSettingDto: UpdateSettingDto): Promise<Setting> {
    const updated = await this.settingModel
      .findByIdAndUpdate('1', updateSettingDto, { new: true })
      .exec();
    if (!updated) throw new NotFoundException('Settings not found');
    return updated;
  }
}

@ApiTags('Settings')
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Get global app settings (Public)' })
  getSettings() {
    return this.settingsService.getSettings();
  }

  @Patch()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update global app settings (Admin)' })
  updateSettings(@Body() updateSettingDto: UpdateSettingDto) {
    return this.settingsService.updateSettings(updateSettingDto);
  }
}
