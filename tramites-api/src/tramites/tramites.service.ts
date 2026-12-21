
import { Injectable } from '@nestjs/common';
import { Solicitud } from './interfaces/solicitud.interface';

import { CertificadoFactory } from './factories/certificado.factory';
import { HistorialFactory } from './factories/historial.factory';
import { ConstanciaFactory } from './factories/constancia.factory';

@Injectable()
export class TramitesService {
  private solicitudes: Solicitud[] = [];

  private certificadoFactory = new CertificadoFactory();
  private historialFactory = new HistorialFactory();
  private constanciaFactory = new ConstanciaFactory();

  crearCertificado(
    codigoEstudiante: string,
    universidad: string,
    motivo?: string,
  ): Solicitud {
    const solicitud = this.certificadoFactory.crearSolicitud(
      this.solicitudes.length + 1,
      codigoEstudiante,
      universidad,
      motivo,
    );

    this.solicitudes.push(solicitud);
    return solicitud;
  }

  crearHistorial(
    codigoEstudiante: string,
    universidad: string,
    motivo?: string,
  ): Solicitud {
    const solicitud = this.historialFactory.crearSolicitud(
      this.solicitudes.length + 1,
      codigoEstudiante,
      universidad,
      motivo,
    );

    this.solicitudes.push(solicitud);
    return solicitud;
  }

  crearConstancia(
    codigoEstudiante: string,
    universidad: string,
    motivo?: string,
  ): Solicitud {
    const solicitud = this.constanciaFactory.crearSolicitud(
      this.solicitudes.length + 1,
      codigoEstudiante,
      universidad,
      motivo,
    );

    this.solicitudes.push(solicitud);
    return solicitud;
  }

  obtenerSolicitudes(): Solicitud[] {
    return this.solicitudes;
  }
}
