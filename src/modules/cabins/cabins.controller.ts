import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { CabinsService } from './cabins.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateCabinDto, UpdateCabinDto } from './dto/cabins.dtos';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Cabins')
@Controller('cabins')
export class CabinsController {
  constructor(
    private readonly cabinsService: CabinsService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all cabins (Public)' })
  findAll() {
    return this.cabinsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific cabin (Public)' })
  findOne(@Param('id') id: string) {
    return this.cabinsService.findOne(id);
  }
  
  @Post('upload')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'employee')
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload a cabin image' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) return { url: '' };
    const uploadedFile = await this.cloudinaryService.uploadImage(file);
    return {
      url: uploadedFile.secure_url,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'employee')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new cabin (Admin)' })
  create(@Body() createCabinDto: CreateCabinDto) {
    return this.cabinsService.create(createCabinDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'employee')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a cabin (Admin)' })
  update(@Param('id') id: string, @Body() updateCabinDto: UpdateCabinDto) {
    return this.cabinsService.update(id, updateCabinDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'employee')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a cabin (Admin)' })
  remove(@Param('id') id: string) {
    return this.cabinsService.remove(id);
  }
}
