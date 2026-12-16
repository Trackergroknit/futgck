// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { runRealtimeSubscriptionHilFromEnvironment } from '../../mist/src/realtime/hil/realtime-subscription-hil';
void runRealtimeSubscriptionHilFromEnvironment().catch((error: unknown) => {
  process.stderr.write(
    (error instanceof Error ? error.message : String(error)) + '\n',
  );
  process.exitCode = 1;
});
