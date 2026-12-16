// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Module } from '@nestjs/common';
import { TimezoneService } from './timezone.service';

@Module({
  providers: [TimezoneService],
  exports: [TimezoneService],
})
export class TimezoneModule {}
