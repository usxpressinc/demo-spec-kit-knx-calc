import { ExpressionParser } from './expressionParser';
import type { SummationConfig, SummationResult } from '../types/graph';

export class SummationCalculator {
  private parser: ExpressionParser;
  private maxIterations = 10000;

  constructor() {
    this.parser = new ExpressionParser();
  }

  calculate(config: SummationConfig): SummationResult {
    const { expression, indexVariable, lowerBound, upperBound } = config;

    if (lowerBound > upperBound) {
      return {
        config,
        value: 0,
        iterationCount: 0,
        isError: true,
        errorMessage: 'Lower bound must be less than or equal to upper bound',
      };
    }

    const iterationCount = upperBound - lowerBound + 1;

    if (iterationCount > this.maxIterations) {
      return {
        config,
        value: 0,
        iterationCount: 0,
        isError: true,
        errorMessage: `Too many iterations (${iterationCount}). Maximum allowed is ${this.maxIterations}`,
      };
    }

    try {
      let sum = 0;

      for (let i = lowerBound; i <= upperBound; i++) {
        // Replace index variable with current value
        const substitutedExpression = this.substituteVariable(expression, indexVariable, i);
        const evalResult = this.parser.evaluate(substitutedExpression);

        if (evalResult.isError) {
          return {
            config,
            value: 0,
            iterationCount: i - lowerBound,
            isError: true,
            errorMessage: `Error at ${indexVariable}=${i}: ${evalResult.errorMessage}`,
          };
        }

        const numValue = typeof evalResult.value === 'number' ? evalResult.value : parseFloat(String(evalResult.value));

        if (!isFinite(numValue) || isNaN(numValue)) {
          return {
            config,
            value: 0,
            iterationCount: i - lowerBound,
            isError: true,
            errorMessage: `Invalid result at ${indexVariable}=${i}`,
          };
        }

        sum += numValue;
      }

      return {
        config,
        value: sum,
        iterationCount,
        isError: false,
      };
    } catch (e) {
      return {
        config,
        value: 0,
        iterationCount: 0,
        isError: true,
        errorMessage: e instanceof Error ? e.message : 'Calculation failed',
      };
    }
  }

  private substituteVariable(expression: string, variable: string, value: number): string {
    // Use word boundary to avoid replacing parts of other variable names
    const regex = new RegExp(`\\b${variable}\\b`, 'g');
    return expression.replace(regex, `(${value})`);
  }
}
