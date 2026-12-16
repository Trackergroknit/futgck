// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { BaseHealthVo, HealthStatus } from '@app/transport';

export interface NotificationHealthVo extends BaseHealthVo {
  status: HealthStatus;
  service: 'notification';
  instance: 'notification';
  timestamp: string;
}
