import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCalculator } from '../../../src/hooks/useCalculator';

describe('useCalculator', () => {
  it('should initialize with empty expression', () => {
    const { result } = renderHook(() => useCalculator());
    expect(result.current.expression).toBe('');
  });

  it('should initialize with radians as default angle unit', () => {
    const { result } = renderHook(() => useCalculator());
    expect(result.current.angleUnit).toBe('radians');
  });

  it('should append to expression', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => {
      result.current.appendToExpression('1');
      result.current.appendToExpression('2');
      result.current.appendToExpression('3');
    });
    expect(result.current.expression).toBe('123');
  });

  it('should evaluate expression correctly', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => {
      result.current.setExpression('2 + 3');
    });
    act(() => {
      result.current.evaluate();
    });
    expect(result.current.result?.value).toBe(5);
    expect(result.current.result?.isError).toBe(false);
  });

  it('should clear expression', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => {
      result.current.setExpression('123');
      result.current.clear();
    });
    expect(result.current.expression).toBe('');
    expect(result.current.result).toBeNull();
  });

  it('should handle backspace', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => {
      result.current.setExpression('123');
      result.current.backspace();
    });
    expect(result.current.expression).toBe('12');
  });

  it('should toggle angle unit', () => {
    const { result } = renderHook(() => useCalculator());
    expect(result.current.angleUnit).toBe('radians');
    act(() => {
      result.current.setAngleUnit('degrees');
    });
    expect(result.current.angleUnit).toBe('degrees');
  });

  it('should add to history on successful evaluation', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => {
      result.current.setExpression('2 + 3');
    });
    act(() => {
      result.current.evaluate();
    });
    expect(result.current.history.length).toBe(1);
    expect(result.current.history[0].expression).toBe('2 + 3');
    expect(result.current.history[0].result).toBe('5');
  });

  it('should clear history', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => {
      result.current.setExpression('2 + 3');
    });
    act(() => {
      result.current.evaluate();
    });
    act(() => {
      result.current.clearHistory();
    });
    expect(result.current.history.length).toBe(0);
  });

  it('should handle errors gracefully', () => {
    const { result } = renderHook(() => useCalculator());
    act(() => {
      result.current.setExpression('1/0');
    });
    act(() => {
      result.current.evaluate();
    });
    expect(result.current.result?.isError).toBe(true);
  });
});
