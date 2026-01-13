export interface GraphFunction {
  id: string;
  expression: string;
  color: string;
  visible: boolean;
  isValid: boolean;
  errorMessage?: string;
}

export interface GraphViewport {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface GraphScale {
  xScale: 'linear' | 'logarithmic';
  yScale: 'linear' | 'logarithmic';
}

export interface TracePoint {
  functionId: string;
  x: number;
  y: number;
  isValid: boolean;
}

export interface IntegralConfig {
  functionId: string;
  expression: string;
  lowerBound: number;
  upperBound: number;
  isActive: boolean;
  subdivisions?: number;
}

export interface IntegralResult {
  value: number;
  isError: boolean;
  errorMessage?: string;
}

export interface SummationConfig {
  expression: string;
  indexVariable: string;
  lowerBound: number;
  upperBound: number;
}

export interface SummationResult {
  config: SummationConfig;
  value: number;
  iterationCount: number;
  isError: boolean;
  errorMessage?: string;
}

export const GRAPH_COLORS = [
  '#2196F3', // Blue
  '#FF5722', // Orange
  '#4CAF50', // Green
  '#9C27B0', // Purple
  '#FFC107', // Amber
];

export const DEFAULT_VIEWPORT: GraphViewport = {
  xMin: -10,
  xMax: 10,
  yMin: -10,
  yMax: 10,
};
