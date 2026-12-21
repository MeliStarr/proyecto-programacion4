import { Solicitud } from '../interfaces/solicitud.interface';
import { SolicitudFactory } from './solicitud.factory';

export class HistorialFactory extends SolicitudFactory {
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
      tipoTramite: 'HISTORIAL_ACADEMICO',
      motivo,
      estado: 'PENDIENTE',
      fechaSolicitud: new Date(),
    };
  }
}