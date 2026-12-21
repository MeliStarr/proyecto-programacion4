import { Body, Controller, Get, Post } from '@nestjs/common';
import { TramitesService } from './tramites.service';

@Controller('tramites')
export class TramitesController {
  constructor(private readonly tramitesService: TramitesService) {}

  @Post('certificados')
  crearCertificado(
    @Body()//recibe los datos enviados
    datos: {
      codigoEstudiante: string;
      universidad: string;
      motivo?: string;
    },
  ) {
    return this.tramitesService.crearCertificado(
      datos.codigoEstudiante,
      datos.universidad,
      datos.motivo,
    );
  }

  @Get('solicitudes')
  obtenerSolicitudes() {
    return this.tramitesService.obtenerSolicitudes();
  }
}
