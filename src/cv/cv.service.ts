import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cv } from './entities/cv.entity';
import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';
import { User } from '../user/entities/user.entity';
import { Skill } from '../skill/entities/skill.entity';

@Injectable()
export class CvService {
  constructor(
    @InjectRepository(Cv)
    private readonly cvRepository: Repository<Cv>,
  ) {}

async create(createCvDto: CreateCvDto, userId?: number): Promise<Cv> {
  const cv = this.cvRepository.create(createCvDto);
  
  if (userId) {
    // Find the user and assign them as owner
    cv.user = { id: userId } as any;  // TypeORM accepts partial entity
  }
  
  return await this.cvRepository.save(cv);
}

  async findAll(): Promise<Cv[]> {
    return await this.cvRepository.find({
      relations: ['user', 'skills'],  // Load related entities
    });
  }

async findByUser(userId: number): Promise<Cv[]> {
  return await this.cvRepository.find({
    where: { user: { id: userId } },
    relations: ['user', 'skills'],
  });
}

  async findOne(id: number): Promise<Cv> {
    const cv = await this.cvRepository.findOne({
      where: { id },
      relations: ['user', 'skills'],
    });
    if (!cv) {
      throw new NotFoundException(`CV #${id} not found`);
    }
    return cv;
  }

  async update(id: number, updateCvDto: UpdateCvDto): Promise<Cv> {
    const cv = await this.findOne(id);
    Object.assign(cv, updateCvDto);
    return await this.cvRepository.save(cv);
  }

  async remove(id: number): Promise<void> {
    const cv = await this.findOne(id);
    await this.cvRepository.remove(cv);
  }

  // Method used for seeding
  async createWithRelations(cvData: Partial<Cv>): Promise<Cv> {
    const cv = this.cvRepository.create(cvData);
    return await this.cvRepository.save(cv);
  }
}