import { Injectable } from '@nestjs/common';
import { AcademicRecord } from '../interface/academic-record.interface';
import { UniversitiesProvider } from '../interface/university-provider.interface';

@Injectable()
export class UniversityCAdapter implements UniversitiesProvider {

  async getAcademicRecords(): Promise<AcademicRecord[]> {//obtiene a la uniC y devuelve lista en el formato nuevo

    const url = process.env.UNIVERSITY_C_API_URL;

    const response = await fetch(`${url}/students`);//api de la universidad C

    if (!response.ok) {
      throw new Error('Error al consultar Universidad C');
    }

    const students = await response.json();

    return (students as any[]).map((student) => ({
      universityId: 3,
      enrolment: student.codigoAluno,
      document: student.numeroDocumento,
      fullname: `${student.nome} ${student.sobrenome}`,
      program: student.curso,
      semester: student.nivelAcademico ?? null,
      academicYear: null,
      average: Number(student.media),
      status: student.situacaoAcademica ? 'ACTIVE' : 'INACTIVE',
    }));
  }
}
