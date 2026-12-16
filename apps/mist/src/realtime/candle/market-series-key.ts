// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { RealtimeSource } from '../realtime.types';

export function marketSeriesKey(
  securityId: number,
  source: RealtimeSource,
): string {
  return `${securityId}:${source}`;
}
