import { create, all, type MathJsInstance } from 'mathjs';
import type { AngleUnit } from '../types';

interface EvaluationResult {
  value: number | string;
  isError: boolean;
  errorMessage?: string;
}

export class ExpressionParser {
  private math: MathJsInstance;
  private angleUnit: AngleUnit = 'radians';

  constructor() {
    this.math = create(all);
  }

  setAngleUnit(unit: AngleUnit): void {
    this.angleUnit = unit;
  }

  getAngleUnit(): AngleUnit {
    return this.angleUnit;
  }

  evaluate(expression: string): EvaluationResult {
    try {
      let processedExpression = expression;

      // Convert trig functions for degrees mode
      if (this.angleUnit === 'degrees') {
        processedExpression = this.convertTrigToDegrees(processedExpression);
      }

      const result = this.math.evaluate(processedExpression);

      // Handle Infinity
      if (result === Infinity || result === -Infinity) {
        return {
          value: result,
          isError: true,
          errorMessage: 'Result is infinite',
        };
      }

      // Handle NaN
      if (typeof result === 'number' && isNaN(result)) {
        return {
          value: NaN,
          isError: true,
          errorMessage: 'Result is undefined',
        };
      }

      // Handle complex numbers (from log of negative)
      if (typeof result === 'object' && result.im !== undefined) {
        return {
          value: NaN,
          isError: true,
          errorMessage: 'Result is a complex number',
        };
      }

      return {
        value: typeof result === 'number' ? result : String(result),
        isError: false,
      };
    } catch (error) {
      return {
        value: '',
        isError: true,
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  evaluateFunction(expression: string, x: number): number {
    try {
      let processedExpression = expression;

      if (this.angleUnit === 'degrees') {
        processedExpression = this.convertTrigToDegrees(processedExpression);
      }

      const result = this.math.evaluate(processedExpression, { x });

      if (typeof result === 'number') {
        return result;
      }

      // Handle complex numbers
      if (typeof result === 'object' && result.im !== undefined) {
        return NaN;
      }

      return NaN;
    } catch {
      return NaN;
    }
  }

  private convertTrigToDegrees(expression: string): string {
    // Wrap trig function arguments with degree conversion
    // sin(x) -> sin(x * pi / 180)
    const trigFunctions = ['sin', 'cos', 'tan'];
    let result = expression;

    for (const fn of trigFunctions) {
      // Match function calls like sin(...) but not asin(...)
      const regex = new RegExp(`(?<!a)${fn}\\(([^)]+)\\)`, 'g');
      result = result.replace(regex, `${fn}(($1) * pi / 180)`);
    }

    return result;
  }
}
