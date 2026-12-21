export interface Solicitud {
  id: number;
  codigoEstudiante: string;
  universidad: string;
  tipoTramite: string;
  motivo?: string;//? puede mottirse
  estado: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA';//estado de la solicitud
  fechaSolicitud: Date;
}
