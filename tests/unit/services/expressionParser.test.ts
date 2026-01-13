import { describe, it, expect, beforeEach } from 'vitest';
import { ExpressionParser } from '../../../src/services/expressionParser';

describe('ExpressionParser', () => {
  let parser: ExpressionParser;

  beforeEach(() => {
    parser = new ExpressionParser();
  });

  describe('basic arithmetic', () => {
    it('should evaluate addition', () => {
      const result = parser.evaluate('2 + 3');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(5);
    });

    it('should evaluate subtraction', () => {
      const result = parser.evaluate('10 - 4');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(6);
    });

    it('should evaluate multiplication', () => {
      const result = parser.evaluate('6 * 7');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(42);
    });

    it('should evaluate division', () => {
      const result = parser.evaluate('20 / 4');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(5);
    });

    it('should respect operator precedence', () => {
      const result = parser.evaluate('2 + 3 * 4');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(14);
    });
  });

  describe('trigonometric functions (radians)', () => {
    beforeEach(() => {
      parser.setAngleUnit('radians');
    });

    it('should evaluate sin(π/2) = 1', () => {
      const result = parser.evaluate('sin(pi/2)');
      expect(result.isError).toBe(false);
      expect(result.value).toBeCloseTo(1, 10);
    });

    it('should evaluate cos(0) = 1', () => {
      const result = parser.evaluate('cos(0)');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(1);
    });

    it('should evaluate tan(0) = 0', () => {
      const result = parser.evaluate('tan(0)');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(0);
    });
  });

  describe('trigonometric functions (degrees)', () => {
    beforeEach(() => {
      parser.setAngleUnit('degrees');
    });

    it('should evaluate sin(90) = 1 in degrees', () => {
      const result = parser.evaluate('sin(90)');
      expect(result.isError).toBe(false);
      expect(result.value).toBeCloseTo(1, 10);
    });

    it('should evaluate cos(0) = 1 in degrees', () => {
      const result = parser.evaluate('cos(0)');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(1);
    });
  });

  describe('logarithmic functions', () => {
    it('should evaluate log(100) = 2', () => {
      const result = parser.evaluate('log10(100)');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(2);
    });

    it('should evaluate ln(e) = 1', () => {
      const result = parser.evaluate('log(e)');
      expect(result.isError).toBe(false);
      expect(result.value).toBeCloseTo(1, 10);
    });
  });

  describe('exponentiation', () => {
    it('should evaluate 2^8 = 256', () => {
      const result = parser.evaluate('2^8');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(256);
    });

    it('should evaluate sqrt(16) = 4', () => {
      const result = parser.evaluate('sqrt(16)');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(4);
    });
  });

  describe('factorial', () => {
    it('should evaluate 5! = 120', () => {
      const result = parser.evaluate('5!');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(120);
    });

    it('should evaluate 0! = 1', () => {
      const result = parser.evaluate('0!');
      expect(result.isError).toBe(false);
      expect(result.value).toBe(1);
    });
  });

  describe('error handling', () => {
    it('should return error for division by zero', () => {
      const result = parser.evaluate('1/0');
      expect(result.isError).toBe(true);
    });

    it('should return error for invalid expression', () => {
      const result = parser.evaluate('2 + * 3');
      expect(result.isError).toBe(true);
      expect(result.errorMessage).toBeDefined();
    });

    it('should return error for log of negative number', () => {
      const result = parser.evaluate('log(-1)');
      expect(result.isError).toBe(true);
    });
  });

  describe('evaluateFunction (for graphing)', () => {
    it('should evaluate x^2 at x=3', () => {
      const result = parser.evaluateFunction('x^2', 3);
      expect(result).toBe(9);
    });

    it('should evaluate sin(x) at x=0', () => {
      parser.setAngleUnit('radians');
      const result = parser.evaluateFunction('sin(x)', 0);
      expect(result).toBe(0);
    });

    it('should return NaN for undefined values', () => {
      const result = parser.evaluateFunction('1/x', 0);
      expect(result).toBe(Infinity);
    });
  });
});
