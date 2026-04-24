import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Req,
  ForbiddenException,
} from '@nestjs/common';
import type { Request } from 'express';
import { CvService } from './cv.service';
import type { CreateCvDto } from './dto/create-cv.dto';
import type { UpdateCvDto } from './dto/update-cv.dto';

@Controller('cvs')
export class CvController {
  constructor(private readonly cvService: CvService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createCvDto: CreateCvDto, @Req() req: Request) {
    // req.userId was injected by the middleware
    return this.cvService.create(createCvDto, req.userId);
  }

  @Get()
  findAll() {
    return this.cvService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cvService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCvDto: UpdateCvDto,
    @Req() req: Request,
  ) {
    // Check ownership before updating
    const cv = await this.cvService.findOne(id);
    if (cv.user?.id !== req.userId) {
      throw new ForbiddenException('You can only update your own CVs');
    }
    return this.cvService.update(id, updateCvDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    // Check ownership before deleting
    const cv = await this.cvService.findOne(id);
    if (cv.user?.id !== req.userId) {
      throw new ForbiddenException('You can only delete your own CVs');
    }
    return this.cvService.remove(id);
  }
}