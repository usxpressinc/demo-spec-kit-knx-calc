export type CalculatorMode = 'scientific' | 'graphing';

export type AngleUnit = 'radians' | 'degrees';

export interface Expression {
  id: string;
  raw: string;
  timestamp: number;
}

export interface CalculationResult {
  expressionId: string;
  value: number | string;
  isError: boolean;
  errorMessage?: string;
}

export interface HistoryEntry {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
  mode: CalculatorMode;
}
