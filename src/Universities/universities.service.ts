import { Injectable } from '@nestjs/common';
import { UniversityAAdapter } from '../Adapter/university-a-adapter';
import { UniversityBAdapter } from '../Adapter/university-b-adapter';

@Injectable()
export class UniversitiesService {
  constructor(
    private readonly universityAAdapter: UniversityAAdapter,
    private readonly universityBAdapter: UniversityBAdapter,
  ) {}

  async findAll() {
    const [universityA, universityB] = await Promise.all([
      this.universityAAdapter.getAcademicRecords(),
      this.universityBAdapter.getAcademicRecords(),
    ]);

    return [...universityA, ...universityB];
  }
}