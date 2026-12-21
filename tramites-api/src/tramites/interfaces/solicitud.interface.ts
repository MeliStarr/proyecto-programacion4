import { TipoTramite } from '../types/tipo-tramite.type';

export interface Solicitud {
  id: number;
  codigoEstudiante: string;
  universidad: string;
  tipoTramite: TipoTramite;
  motivo?: string;//? puede mottirse
  estado: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA';//estado de la solicitud
  fechaSolicitud: Date;
}
