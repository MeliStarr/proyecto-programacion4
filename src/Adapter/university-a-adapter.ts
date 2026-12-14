import { Injectable } from '@nestjs/common';
import { AcademicRecord } from '../interface/academic-record.interface';
import { UniversitiesProvider } from '../interface/university-provider.interface';

@Injectable()
export class UniversityAAdapter implements UniversitiesProvider {

  async getAcademicRecords(): Promise<AcademicRecord[]> {

    const url = process.env.UNIVERSITY_A_API_URL;

    const response = await fetch(`${url}/students`);

    if (!response.ok) {
      throw new Error('Error al consultar Universidad A');
    }

    const students = await response.json();

    return (students as any[]).map((student) => ({
      universityId: 1,
      enrolment: student.matricula,
      document: student.documento,
      fullname: `${student.nombres} ${student.apellidos}`,
      program: student.carrera,
      semester: student.semestre ?? null,
      academicYear: null,
      average: Number(student.promedio),
      status: this.convertStatus(student.estado),
    }));
  }

  private convertStatus(
    estado: string,
  ): AcademicRecord['status'] {

    switch (estado.trim()) {
      case 'ACTIVO':
        return 'ACTIVE';

      case 'GRADUADO':
        return 'GRADUATED';

      case 'INACTIVO':
      case 'RETIRADO':
        return 'INACTIVE';

      default:
        return 'INACTIVE';
    }
  }
}