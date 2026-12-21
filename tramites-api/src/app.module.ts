import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { TramitesController } from './tramites/tramites.controller';
import { TramitesService } from './tramites/tramites.service';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'tramites-api',
    }),
  ],
  controllers: [
    AppController,
    TramitesController,
  ],
  providers: [
    AppService,
    TramitesService,
  ],
})
export class AppModule {}