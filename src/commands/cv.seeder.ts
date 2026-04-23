// This is a standalone application - no web server
// It just uses NestJS's DI container to run database operations

import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';  // Use RELATIVE import!
import { UserService } from '../user/user.service';
import { CvService } from '../cv/cv.service';
import { SkillService } from '../skill/skill.service';
import { User } from '../user/entities/user.entity';
import { Skill } from '../skill/entities/skill.entity';
import { CreateUserDto } from '../user/dto/create-user.dto';

// Import faker library for generating fake data
import {
  randFirstName,
  randLastName,
  randNumber,
  randJobTitle,
  randEmail,
  randUserName,
  randSkill,
} from '@ngneat/falso';

async function bootstrap() {
  console.log('🌱 Starting database seeding...');
  
  // Create standalone application (no HTTP server)
  const app = await NestFactory.createApplicationContext(AppModule);

  // Get services from the DI container
  const userService = app.get(UserService);
  const cvService = app.get(CvService);
  const skillService = app.get(SkillService);

  // 1. Create Skills
  console.log('Creating skills...');
  const skillNames = [
    'JavaScript', 'TypeScript', 'React', 'NestJS', 
    'Python', 'Docker', 'MySQL', 'MongoDB'
  ];
  
  const skills: Skill[] = [];
  for (const name of skillNames) {
    const skill = await skillService.create({ designation: name });
    skills.push(skill);
  }
  console.log(`✅ Created ${skills.length} skills`);

  // 2. Create Users
  console.log('Creating users...');
  const users: User[] = [];
  for (let i = 0; i < 5; i++) {
    const userData: CreateUserDto & { role: string } = {
      username: randUserName(),
      email: randEmail(),
      password: 'password123',  // In real app, hash this!
      role: i === 0 ? 'admin' : 'user',  // First user is admin
    };

    const user = await userService.create(userData);
    users.push(user);
  }
  console.log(`✅ Created ${users.length} users`);

  // 3. Create CVs
  console.log('Creating CVs...');
  for (let i = 0; i < 10; i++) {
    // Pick a random user for this CV
    const randomUser = users[Math.floor(Math.random() * users.length)];
    
    // Pick 2-4 random skills
    const randomSkills = skills
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.floor(Math.random() * 3) + 2);

    await cvService.createWithRelations({
      name: randLastName(),
      firstname: randFirstName(),
      age: randNumber({ min: 20, max: 50 }),
      cin: `CIN${randNumber({ min: 10000000, max: 99999999 })}`,
      job: randJobTitle(),
      path: `/images/cv${i}.jpg`,
      user: randomUser,
      skills: randomSkills,
    });
  }
  console.log(`✅ Created 10 CVs`);

  console.log('🎉 Seeding complete!');
  await app.close();
}

bootstrap().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});