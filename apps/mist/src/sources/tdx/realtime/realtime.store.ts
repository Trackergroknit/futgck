// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Injectable } from '@nestjs/common';
import { BaseRealtimeStore } from '../../../realtime/realtime-state.store';

@Injectable()
export class TdxRealtimeStore extends BaseRealtimeStore {}
