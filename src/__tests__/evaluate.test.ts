import { describe, it, expect } from 'vitest';
import { evaluate } from '../utils/evaluate';

describe('evaluate', () => {
  describe('basic arithmetic', () => {
    it('should add two numbers', () => {
      expect(evaluate('5+3')).toBe('8');
    });

    it('should subtract two numbers', () => {
      expect(evaluate('10-4')).toBe('6');
    });

    it('should multiply two numbers', () => {
      expect(evaluate('6*7')).toBe('42');
    });

    it('should divide two numbers', () => {
      expect(evaluate('20/4')).toBe('5');
    });
  });

  describe('division by zero', () => {
    it('should return Error for division by zero', () => {
      expect(evaluate('10/0')).toBe('Error');
    });
  });

  describe('edge cases', () => {
    it('should handle single number', () => {
      expect(evaluate('42')).toBe('42');
    });

    it('should handle empty expression', () => {
      expect(evaluate('')).toBe('0');
    });
  });

  describe('decimal numbers', () => {
    it('should add decimal numbers', () => {
      expect(evaluate('3.5+2.5')).toBe('6');
    });

    it('should divide and return decimal result', () => {
      expect(evaluate('10/4')).toBe('2.5');
    });

    it('should limit to 8 decimal places', () => {
      const result = evaluate('10/3');
      expect(result.split('.')[1]?.length).toBeLessThanOrEqual(8);
    });

    it('should trim trailing zeros', () => {
      expect(evaluate('1.5+1.5')).toBe('3');
    });
  });

  describe('operator precedence', () => {
    it('should respect multiplication before addition', () => {
      expect(evaluate('2+3*4')).toBe('14');
    });

    it('should respect division before subtraction', () => {
      expect(evaluate('10-6/2')).toBe('7');
    });

    it('should handle chained addition and subtraction left to right', () => {
      expect(evaluate('10-2+5')).toBe('13');
    });

    it('should handle complex expression with mixed operators', () => {
      expect(evaluate('2+3*4-6/2')).toBe('11');
    });
  });
});
