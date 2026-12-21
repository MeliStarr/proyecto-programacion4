import 'dotenv/config';//
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { UniversitiesModule } from './Universities/universities.module';

async function bootstrap() {
  const app = await NestFactory.create(UniversitiesModule);

  // Permitir que la interfaz web consuma la API
  app.enableCors();
  
  await app.listen(3000);

  console.log('UniConnect funcionando en http://localhost:3000');
}

bootstrap();