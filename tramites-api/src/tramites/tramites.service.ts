import { Injectable } from '@nestjs/common';
import { Solicitud } from './interfaces/solicitud.interface';
import { CertificadoFactory } from './factories/certificado.factory';

@Injectable()
export class TramitesService {
  private solicitudes: Solicitud[] = [];
  private certificadoFactory = new CertificadoFactory();

  crearCertificado(
    codigoEstudiante: string,
    universidad: string,
    motivo?: string,
  ): Solicitud {
    const id = this.solicitudes.length + 1;
//factory method
    const solicitud = this.certificadoFactory.crearSolicitud(
      id,
      codigoEstudiante,
      universidad,
      motivo,
    );

    this.solicitudes.push(solicitud);//guarda la solicitud creada

    return solicitud;
  }

  obtenerSolicitudes(): Solicitud[] {//devuelve todas las solicitudes
    return this.solicitudes;
  }
}
