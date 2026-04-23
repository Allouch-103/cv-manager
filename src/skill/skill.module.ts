import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SkillService } from './skill.service';
import { SkillController } from './skill.controller';
import { Skill } from './entities/skill.entity';

@Module({
  // Register the Skill entity with TypeORM for this module
  imports: [TypeOrmModule.forFeature([Skill])],
  controllers: [SkillController],
  providers: [SkillService],
  // exports makes SkillService available in other modules
  exports: [SkillService],
})
export class SkillModule {}