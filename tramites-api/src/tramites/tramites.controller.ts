import { Body, Controller, Get, Post } from '@nestjs/common';
import { TramitesService } from './tramites.service';

@Controller('tramites')
export class TramitesController {
  constructor(private readonly tramitesService: TramitesService) {}

  @Post('certificados')
  crearCertificado(
    @Body()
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

  @Post('historiales')
  crearHistorial(
    @Body()
    datos: {
      codigoEstudiante: string;
      universidad: string;
      motivo?: string;
    },
  ) {
    return this.tramitesService.crearHistorial(
      datos.codigoEstudiante,
      datos.universidad,
      datos.motivo,
    );
  }

  @Post('constancias')
  crearConstancia(
    @Body()
    datos: {
      codigoEstudiante: string;
      universidad: string;
      motivo?: string;
    },
  ) {
    return this.tramitesService.crearConstancia(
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