import { ExpressionParser } from './expressionParser';
import type { IntegralConfig, IntegralResult } from '../types/graph';

export class IntegralCalculator {
  private parser: ExpressionParser;
  private defaultSubdivisions = 1000;

  constructor() {
    this.parser = new ExpressionParser();
  }

  calculate(config: IntegralConfig): IntegralResult {
    const { expression, lowerBound, upperBound, subdivisions = this.defaultSubdivisions } = config;

    if (lowerBound >= upperBound) {
      return {
        value: 0,
        isError: true,
        errorMessage: 'Lower bound must be less than upper bound',
      };
    }

    try {
      const result = this.simpsonsRule(expression, lowerBound, upperBound, subdivisions);

      if (!isFinite(result) || isNaN(result)) {
        return {
          value: 0,
          isError: true,
          errorMessage: 'Integral calculation resulted in invalid value',
        };
      }

      return {
        value: result,
        isError: false,
      };
    } catch (e) {
      return {
        value: 0,
        isError: true,
        errorMessage: e instanceof Error ? e.message : 'Failed to calculate integral',
      };
    }
  }

  private simpsonsRule(
    expression: string,
    a: number,
    b: number,
    n: number
  ): number {
    // Ensure n is even for Simpson's rule
    if (n % 2 !== 0) {
      n += 1;
    }

    const h = (b - a) / n;
    let sum = this.parser.evaluateFunction(expression, a) + this.parser.evaluateFunction(expression, b);

    for (let i = 1; i < n; i++) {
      const x = a + i * h;
      const y = this.parser.evaluateFunction(expression, x);

      if (!isFinite(y) || isNaN(y)) {
        continue;
      }

      if (i % 2 === 0) {
        sum += 2 * y;
      } else {
        sum += 4 * y;
      }
    }

    return (h / 3) * sum;
  }

  getPoints(
    expression: string,
    lowerBound: number,
    upperBound: number,
    numPoints: number = 100
  ): Array<{ x: number; y: number }> {
    const points: Array<{ x: number; y: number }> = [];
    const step = (upperBound - lowerBound) / numPoints;

    for (let i = 0; i <= numPoints; i++) {
      const x = lowerBound + i * step;
      const y = this.parser.evaluateFunction(expression, x);

      if (isFinite(y) && !isNaN(y)) {
        points.push({ x, y });
      }
    }

    return points;
  }
}
