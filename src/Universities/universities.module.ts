import { Module } from '@nestjs/common';
import { UniversitiesController } from './universities.controller';
import { UniversitiesService } from './universities.service';
import { UniversityAAdapter } from '../Adapter/university-a-adapter';
import { UniversityBAdapter } from '../Adapter/university-b-adapter';
import { UniversityCAdapter } from '../Adapter/university-c-adapter';

@Module({
  controllers: [UniversitiesController],
  providers: [
    UniversitiesService,
    UniversityAAdapter,
    UniversityBAdapter,
    UniversityCAdapter,
  ],
})
export class UniversitiesModule {}