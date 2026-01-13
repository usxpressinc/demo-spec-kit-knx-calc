export interface CalculatorState {
  expression: string;
  display: string;
  hasError: boolean;
  lastResult: string | null;
  justEvaluated: boolean;
}

export type CalculatorAction =
  | { type: 'DIGIT'; payload: string }
  | { type: 'OPERATOR'; payload: string }
  | { type: 'DECIMAL' }
  | { type: 'EQUALS' }
  | { type: 'CLEAR' }
  | { type: 'ALL_CLEAR' }
  | { type: 'ERROR'; payload: string };

export type Operator = '+' | '-' | '*' | '/';

export const OPERATOR_PRECEDENCE: Record<Operator, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
};

export const initialState: CalculatorState = {
  expression: '',
  display: '0',
  hasError: false,
  lastResult: null,
  justEvaluated: false,
};
