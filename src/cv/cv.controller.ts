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
  UseGuards,
  Req,
  ForbiddenException,
} from '@nestjs/common';
import type { Request } from 'express';
import { CvService } from './cv.service';
import * as CreateCvDtoModule from './dto/create-cv.dto';
import * as UpdateCvDtoModule from './dto/update-cv.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { User } from '../user/entities/user.entity';
import { UserRole } from '../user/entities/user.entity';

@Controller('cvs')
export class CvController {
  constructor(private readonly cvService: CvService) {}

  // Protected: Only authenticated users can create CVs
  @UseGuards(JwtAuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createCvDto: CreateCvDtoModule.CreateCvDto, @Req() req: Request) {
    const user = req.user as User;  // Passport puts user in req.user
    return this.cvService.create(createCvDto, user.id);
  }

  // Public: Anyone can see CVs, but logged-in users see all, others see none
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Req() req: Request) {
    const user = req.user as User;
    // Admin sees all CVs, regular users see only theirs
    if (user.role === UserRole.ADMIN) {
      return this.cvService.findAll();
    }
    return this.cvService.findByUser(user.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cvService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCvDto: UpdateCvDtoModule.UpdateCvDto,
    @Req() req: Request,
  ) {
    const user = req.user as User;
    const cv = await this.cvService.findOne(id);
    
    // Only the owner can update (or admin)
    if (cv.user?.id !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only update your own CVs');
    }
    
    return this.cvService.update(id, updateCvDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = req.user as User;
    const cv = await this.cvService.findOne(id);
    
    if (cv.user?.id !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only delete your own CVs');
    }
    
    return this.cvService.remove(id);
  }
}