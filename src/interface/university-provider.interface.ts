import { AcademicRecord } from './academic-record.interface';
export interface UniversitiesProvider {
  getAcademicRecords(): Promise<AcademicRecord[]>;
}