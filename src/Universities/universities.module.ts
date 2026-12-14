import { Module } from '@nestjs/common';
import { UniversitiesController } from './universities.controller';
import { UniversitiesService } from './universities.service';
import { UniversityAAdapter } from '../Adapter/university-a-adapter';
import { UniversityBAdapter } from '../Adapter/university-b-adapter';

@Module({
  controllers: [UniversitiesController],
  providers: [
    UniversitiesService,
    UniversityAAdapter,
    UniversityBAdapter,
  ],
})
export class UniversitiesModule {}