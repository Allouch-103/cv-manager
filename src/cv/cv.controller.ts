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
} from '@nestjs/common';
import { CvService } from './cv.service';
import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';

@Controller('cvs')  // Base URL: /cvs
export class CvController {
  constructor(private readonly cvService: CvService) {}

  // POST /cvs → Create a CV
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createCvDto: CreateCvDto) {
    return this.cvService.create(createCvDto);
  }

  // GET /cvs → Get all CVs
  @Get()
  findAll() {
    return this.cvService.findAll();
  }

  // GET /cvs/1 → Get CV by id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cvService.findOne(id);
  }

  // PATCH /cvs/1 → Update CV
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCvDto: UpdateCvDto,
  ) {
    return this.cvService.update(id, updateCvDto);
  }

  // DELETE /cvs/1 → Delete CV
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cvService.remove(id);
  }
}