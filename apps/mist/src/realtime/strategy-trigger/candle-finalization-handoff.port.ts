// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { CandleFinalizedTriggerV1 } from '@app/contracts';

export const CANDLE_FINALIZATION_HANDOFF_PORT = Symbol(
  'CANDLE_FINALIZATION_HANDOFF_PORT',
);

export interface CandleFinalizationHandoffPort {
  publish(trigger: CandleFinalizedTriggerV1): Promise<void>;
}
