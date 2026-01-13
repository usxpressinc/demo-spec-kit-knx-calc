import { useState, useCallback, useMemo } from 'react';
import type { IntegralConfig, IntegralResult } from '../types/graph';
import { IntegralCalculator } from '../services/integralCalculator';

export interface UseIntegralReturn {
  config: IntegralConfig | null;
  result: IntegralResult | null;
  setConfig: (config: IntegralConfig | null) => void;
  calculate: () => void;
  clear: () => void;
}

export function useIntegral(): UseIntegralReturn {
  const [config, setConfigState] = useState<IntegralConfig | null>(null);
  const [result, setResult] = useState<IntegralResult | null>(null);

  const calculator = useMemo(() => new IntegralCalculator(), []);

  const setConfig = useCallback((newConfig: IntegralConfig | null) => {
    setConfigState(newConfig);
    setResult(null);
  }, []);

  const calculate = useCallback(() => {
    if (!config) {
      return;
    }

    const calcResult = calculator.calculate(config);
    setResult(calcResult);
  }, [config, calculator]);

  const clear = useCallback(() => {
    setConfigState(null);
    setResult(null);
  }, []);

  return {
    config,
    result,
    setConfig,
    calculate,
    clear,
  };
}
