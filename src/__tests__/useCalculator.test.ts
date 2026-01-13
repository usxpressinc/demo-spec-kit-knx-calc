import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCalculator } from '../hooks/useCalculator';

describe('useCalculator', () => {
  describe('DIGIT action', () => {
    it('should add digit to expression', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
      });

      expect(result.current.state.display).toBe('5');
    });

    it('should append multiple digits', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '1' });
        result.current.dispatch({ type: 'DIGIT', payload: '2' });
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
      });

      expect(result.current.state.display).toBe('123');
    });
  });

  describe('OPERATOR action', () => {
    it('should add operator after digit', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
        result.current.dispatch({ type: 'OPERATOR', payload: '+' });
      });

      expect(result.current.state.expression).toBe('5+');
    });
  });

  describe('EQUALS action', () => {
    it('should evaluate expression and show result', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
        result.current.dispatch({ type: 'OPERATOR', payload: '+' });
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'EQUALS' });
      });

      expect(result.current.state.display).toBe('8');
    });

    it('should show Error for division by zero', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '1' });
        result.current.dispatch({ type: 'DIGIT', payload: '0' });
        result.current.dispatch({ type: 'OPERATOR', payload: '/' });
        result.current.dispatch({ type: 'DIGIT', payload: '0' });
        result.current.dispatch({ type: 'EQUALS' });
      });

      expect(result.current.state.display).toBe('Error');
      expect(result.current.state.hasError).toBe(true);
    });
  });

  describe('DECIMAL action', () => {
    it('should add decimal point', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'DECIMAL' });
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
      });

      expect(result.current.state.display).toBe('3.5');
    });

    it('should prevent multiple decimals in same number', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
        result.current.dispatch({ type: 'DECIMAL' });
        result.current.dispatch({ type: 'DECIMAL' });
      });

      expect(result.current.state.expression).toBe('5.');
    });

    it('should allow decimal in second number after operator', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'DECIMAL' });
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
        result.current.dispatch({ type: 'OPERATOR', payload: '+' });
        result.current.dispatch({ type: 'DIGIT', payload: '2' });
        result.current.dispatch({ type: 'DECIMAL' });
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
      });

      expect(result.current.state.expression).toBe('3.5+2.5');
    });
  });

  describe('CLEAR action', () => {
    it('should reset display to 0', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '1' });
        result.current.dispatch({ type: 'DIGIT', payload: '2' });
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'CLEAR' });
      });

      expect(result.current.state.display).toBe('0');
      expect(result.current.state.expression).toBe('');
    });

    it('should clear pending calculation', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
        result.current.dispatch({ type: 'OPERATOR', payload: '+' });
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'ALL_CLEAR' });
      });

      expect(result.current.state.display).toBe('0');
      expect(result.current.state.expression).toBe('');
    });
  });

  describe('chained operations', () => {
    it('should build chained expression', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '2' });
        result.current.dispatch({ type: 'OPERATOR', payload: '+' });
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'OPERATOR', payload: '*' });
        result.current.dispatch({ type: 'DIGIT', payload: '4' });
      });

      expect(result.current.state.expression).toBe('2+3*4');
    });

    it('should evaluate chained expression with precedence', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '2' });
        result.current.dispatch({ type: 'OPERATOR', payload: '+' });
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'OPERATOR', payload: '*' });
        result.current.dispatch({ type: 'DIGIT', payload: '4' });
        result.current.dispatch({ type: 'EQUALS' });
      });

      expect(result.current.state.display).toBe('14');
    });

    it('should continue calculation after equals with operator', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.dispatch({ type: 'DIGIT', payload: '5' });
        result.current.dispatch({ type: 'OPERATOR', payload: '+' });
        result.current.dispatch({ type: 'DIGIT', payload: '3' });
        result.current.dispatch({ type: 'EQUALS' });
      });

      expect(result.current.state.display).toBe('8');

      act(() => {
        result.current.dispatch({ type: 'OPERATOR', payload: '*' });
        result.current.dispatch({ type: 'DIGIT', payload: '2' });
        result.current.dispatch({ type: 'EQUALS' });
      });

      expect(result.current.state.display).toBe('16');
    });
  });
});
