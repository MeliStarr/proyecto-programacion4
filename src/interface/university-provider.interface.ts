import { AcademicRecord } from './academic-record.interface';
export interface UniversitiesProvider {
  getAcademicRecords(): Promise<AcademicRecord[]>;//establece el contrato que deben cumplir los adaptadores de universidades
}