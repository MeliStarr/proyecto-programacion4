import { Injectable } from '@nestjs/common';//permite que NestJS utilice esta clase
import { AcademicRecord } from '../interface/academic-record.interface';//estructura comun
import { UniversitiesProvider } from '../interface/university-provider.interface';//que debe cumplirse, el contrato
@Injectable()
export class UniversityAAdapter implements UniversitiesProvider {//interfaz comun

  async getAcademicRecords(): Promise<AcademicRecord[]> {//obtiene a la uniA y devuelve lista en el formato nuevo
    const url = process.env.UNIVERSITY_A_API_URL;//direccion de la api de la universidad A

    const response = await fetch(`${url}/students`);

    if (!response.ok) {//comprueba errores
      throw new Error('Error al consultar Universidad A');
    }

    const students = await response.json();//obtener los datos

    return (students as any[]).map((student) => ({//transforma los datos de la uniA al formato comun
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