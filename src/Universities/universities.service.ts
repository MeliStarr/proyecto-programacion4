import { Injectable } from '@nestjs/common';
import { UniversityAAdapter } from '../Adapter/university-a-adapter';
import { UniversityBAdapter } from '../Adapter/university-b-adapter';
import { AcademicRecord } from '../interface/academic-record.interface';
import { UniversityCAdapter } from '../Adapter/university-c-adapter';

@Injectable()
export class UniversitiesService {
  constructor(
    private readonly universityAAdapter: UniversityAAdapter,
    private readonly universityBAdapter: UniversityBAdapter,
    private readonly universityCAdapter: UniversityCAdapter,
  ) {}

  async findAll() {
    const [universityA, universityB, universityC] = await Promise.all([//para consultar las tres api
      this.universityAAdapter.getAcademicRecords(),
      this.universityBAdapter.getAcademicRecords(),
      this.universityCAdapter.getAcademicRecords(),
    ]);

    return [...universityA, ...universityB, ...universityC];
  }
}