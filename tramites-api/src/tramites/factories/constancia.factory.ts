import { Solicitud } from '../interfaces/solicitud.interface';
import { SolicitudFactory } from './solicitud.factory';

export class ConstanciaFactory extends SolicitudFactory {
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
      tipoTramite: 'CONSTANCIA_INSCRIPCION',
      motivo,
      estado: 'PENDIENTE',
      fechaSolicitud: new Date(),
    };
  }
}