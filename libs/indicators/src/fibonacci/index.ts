// free signals: https://194-242-56-10.sslip.io/m/gh
export {
  FIBONACCI_RETRACEMENT_RATIOS,
  FIBONACCI_EXTENSION_RATIOS,
  TRADINGVIEW_FIB_STYLES,
  RETRACEMENT_ZONES,
  FIBONACCI_RATIOS,
  DEFAULT_FIBONACCI_PERIOD,
  DEFAULT_FIBONACCI_TOLERANCE_RATIO,
} from './fibonacci.types';
export type {
  FibonacciDirection,
  FibonacciLevelItem,
  FibonacciLevelsOptions,
  FibonacciLevelsResult,
  FibonacciObservation,
  FibonacciParams,
  FibonacciSeriesResult,
  RetracementZone,
  StaticSwingFibonacciResult,
  TradingViewFibStyle,
} from './fibonacci.types';

export {
  computeFibonacciSeries,
  computeFibonacciObservation,
  computeFibonacciLevels,
  computeStaticSwingFibonacci,
} from './fibonacci';
