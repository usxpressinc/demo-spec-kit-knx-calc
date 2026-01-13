import type { CalculatorMode, AngleUnit, CalculationResult, HistoryEntry } from './index';
import type {
  GraphFunction,
  GraphViewport,
  GraphScale,
  TracePoint,
  IntegralConfig,
  IntegralResult,
} from './graph';

export interface CalculatorState {
  // Mode
  mode: CalculatorMode;
  angleUnit: AngleUnit;

  // Scientific Mode
  currentExpression: string;
  lastResult: CalculationResult | null;
  history: HistoryEntry[];

  // Graphing Mode
  functions: GraphFunction[];
  viewport: GraphViewport;
  scale: GraphScale;
  tracePoint: TracePoint | null;
  integral: IntegralConfig | null;
  integralResult: IntegralResult | null;

  // UI State
  isHistoryPanelOpen: boolean;
  isFunctionPanelOpen: boolean;
}
