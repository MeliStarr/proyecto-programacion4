import {Solicitud} from '../interfaces/solicitud.interface';
import {SolicitudFactory} from './solicitud.factory';

export class CertificadoFactory extends SolicitudFactory {//extends hereda la base
  crearSolicitud(
    id: number,
    codigoEstudiante: string,
    universidad: string,
    motivo?: string,
  ): Solicitud {
    return {
      id,
      codigoEstudiante,
      universidad,
      tipoTramite: 'CERTIFICADO_ESTUDIOS',
      motivo,//guarda el modtivo
      estado: 'PENDIENTE',
      fechaSolicitud: new Date(),//registra la fecha de la solicitud
    };
  }
}