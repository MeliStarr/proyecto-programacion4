import {Injectable} from '@nestjs/common';
import { AcademicRecord } from '../interface/academic-record.interface';
import { UniversitiesProvider } from '../interface/university-provider.interface';

@Injectable()
export class UniversityBAdapter implements UniversitiesProvider {

  async getAcademicRecords(): Promise<AcademicRecord[]> {//obtiene a la uniB y devuelve lista en el formato nuevo

    const url = process.env.UNIVERSITY_B_API_URL;

    const response = await fetch(`${url}/students`);//api de la universidad B

    if (!response.ok) {
      throw new Error('Error al consultar Universidad B');
    }

    const students = await response.json();

    return (students as any[]).map((student) => ({
      universityId: 2,
      enrolment: student.student_code,
      document: student.identity_number,
      fullname: `${student.first_name} ${student.last_name}`,
      program: student.program,
      semester: student.academic_level ?? null,
      academicYear: null,
      average: Number(student.gpa),
      status: student.academic_status ? 'ACTIVE' : 'INACTIVE',//convierte el estado booleano a texto
    }));
  }
}