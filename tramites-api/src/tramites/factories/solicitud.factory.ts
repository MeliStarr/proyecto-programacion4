import{Solicitud} from '../interfaces/solicitud.interface';//importar la interfaz de solicitud
import { TipoTramite } from '../types/tipo-tramite.type';//los tipos de tramites

export abstract class SolicitudFactory {
  abstract crearSolicitud(
    id: number,
    codigoEstudiante: string,
    universidad: string,
    //tipoTramite: TipoTramite,
    motivo?: string,//opcional
  ): Solicitud;
}