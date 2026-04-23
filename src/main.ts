import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable global validation
  // This uses class-validator decorators in DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,        // Remove properties not in DTO
    forbidNonWhitelisted: true, // Throw error for extra properties
    transform: true,        // Auto-transform types (string to number etc)
  }));
  
  await app.listen(3000);
  console.log('Server running on http://localhost:3000');
}
bootstrap();