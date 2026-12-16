// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { UtilsModule } from '@app/utils';
import { Module } from '@nestjs/common';
import { ChanController } from './chan.controller';
import { ChanService } from './chan.service';
import { IndicatorModule } from '../indicator/indicator.module';
import { TimezoneModule } from '@app/timezone';

@Module({
  imports: [UtilsModule, IndicatorModule, TimezoneModule],
  providers: [ChanService],
  exports: [ChanService],
})
export class ChanModule {}

@Module({
  imports: [ChanModule, IndicatorModule, TimezoneModule],
  controllers: [ChanController],
})
export class ChanHttpModule {}
