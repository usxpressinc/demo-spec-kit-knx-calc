import { useState, useCallback, useMemo } from 'react';
import type { AngleUnit, CalculationResult, HistoryEntry } from '../types';
import { ExpressionParser } from '../services/expressionParser';

export interface UseCalculatorReturn {
  expression: string;
  result: CalculationResult | null;
  history: HistoryEntry[];
  angleUnit: AngleUnit;
  setExpression: (expr: string) => void;
  appendToExpression: (value: string) => void;
  evaluate: () => void;
  clear: () => void;
  backspace: () => void;
  setAngleUnit: (unit: AngleUnit) => void;
  clearHistory: () => void;
}

export function useCalculator(): UseCalculatorReturn {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [angleUnit, setAngleUnitState] = useState<AngleUnit>('radians');

  const parser = useMemo(() => new ExpressionParser(), []);

  const appendToExpression = useCallback((value: string) => {
    setExpression((prev) => prev + value);
  }, []);

  const evaluate = useCallback(() => {
    if (!expression.trim()) return;

    parser.setAngleUnit(angleUnit);
    const evalResult = parser.evaluate(expression);

    const calcResult: CalculationResult = {
      expressionId: crypto.randomUUID(),
      value: evalResult.value,
      isError: evalResult.isError,
      errorMessage: evalResult.errorMessage,
    };

    setResult(calcResult);

    if (!evalResult.isError) {
      const historyEntry: HistoryEntry = {
        id: crypto.randomUUID(),
        expression: expression,
        result: String(evalResult.value),
        timestamp: Date.now(),
        mode: 'scientific',
      };
      setHistory((prev) => [historyEntry, ...prev]);
    }
  }, [expression, angleUnit, parser]);

  const clear = useCallback(() => {
    setExpression('');
    setResult(null);
  }, []);

  const backspace = useCallback(() => {
    setExpression((prev) => prev.slice(0, -1));
  }, []);

  const setAngleUnit = useCallback((unit: AngleUnit) => {
    setAngleUnitState(unit);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    expression,
    result,
    history,
    angleUnit,
    setExpression,
    appendToExpression,
    evaluate,
    clear,
    backspace,
    setAngleUnit,
    clearHistory,
  };
}
