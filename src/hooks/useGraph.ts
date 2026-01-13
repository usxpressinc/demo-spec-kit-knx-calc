import { useState, useCallback, useMemo } from 'react';
import type { GraphFunction, GraphViewport, GraphScale } from '../types/graph';
import { DEFAULT_VIEWPORT, GRAPH_COLORS } from '../types/graph';
import { ExpressionParser } from '../services/expressionParser';

export interface UseGraphReturn {
  functions: GraphFunction[];
  viewport: GraphViewport;
  scale: GraphScale;
  addFunction: (expression: string) => { success: boolean; error?: string };
  removeFunction: (id: string) => void;
  toggleFunctionVisibility: (id: string) => void;
  updateFunctionExpression: (id: string, expression: string) => void;
  setViewport: (viewport: GraphViewport) => void;
  setScale: (scale: GraphScale) => void;
  resetViewport: () => void;
  pan: (dx: number, dy: number) => void;
  zoom: (factor: number, centerX?: number, centerY?: number) => void;
}

const MAX_FUNCTIONS = 5;

export function useGraph(): UseGraphReturn {
  const [functions, setFunctions] = useState<GraphFunction[]>([]);
  const [viewport, setViewportState] = useState<GraphViewport>(DEFAULT_VIEWPORT);
  const [scale, setScaleState] = useState<GraphScale>({
    xScale: 'linear',
    yScale: 'linear',
  });

  const parser = useMemo(() => new ExpressionParser(), []);

  const validateExpression = useCallback(
    (expression: string): { isValid: boolean; error?: string } => {
      try {
        const result = parser.evaluateFunction(expression, 0);
        if (typeof result !== 'number' || isNaN(result)) {
          // Try with x=1 as well in case x=0 causes issues
          const result2 = parser.evaluateFunction(expression, 1);
          if (typeof result2 !== 'number' || isNaN(result2)) {
            return { isValid: false, error: 'Invalid expression' };
          }
        }
        return { isValid: true };
      } catch (e) {
        return {
          isValid: false,
          error: e instanceof Error ? e.message : 'Invalid expression',
        };
      }
    },
    [parser]
  );

  const addFunction = useCallback(
    (expression: string): { success: boolean; error?: string } => {
      if (functions.length >= MAX_FUNCTIONS) {
        return { success: false, error: `Maximum of ${MAX_FUNCTIONS} functions allowed` };
      }

      const trimmed = expression.trim();
      if (!trimmed) {
        return { success: false, error: 'Expression cannot be empty' };
      }

      const validation = validateExpression(trimmed);

      if (!validation.isValid) {
        return { success: false, error: validation.error };
      }

      const newFunction: GraphFunction = {
        id: crypto.randomUUID(),
        expression: trimmed,
        color: GRAPH_COLORS[functions.length % GRAPH_COLORS.length],
        visible: true,
        isValid: true,
      };

      setFunctions((prev) => [...prev, newFunction]);

      return { success: true };
    },
    [functions.length, validateExpression]
  );

  const removeFunction = useCallback((id: string) => {
    setFunctions((prev) => prev.filter((fn) => fn.id !== id));
  }, []);

  const toggleFunctionVisibility = useCallback((id: string) => {
    setFunctions((prev) =>
      prev.map((fn) => (fn.id === id ? { ...fn, visible: !fn.visible } : fn))
    );
  }, []);

  const updateFunctionExpression = useCallback(
    (id: string, expression: string) => {
      const validation = validateExpression(expression);
      setFunctions((prev) =>
        prev.map((fn) =>
          fn.id === id
            ? {
                ...fn,
                expression,
                isValid: validation.isValid,
                errorMessage: validation.error,
              }
            : fn
        )
      );
    },
    [validateExpression]
  );

  const setViewport = useCallback((newViewport: GraphViewport) => {
    setViewportState(newViewport);
  }, []);

  const setScale = useCallback((newScale: GraphScale) => {
    setScaleState(newScale);
  }, []);

  const resetViewport = useCallback(() => {
    setViewportState(DEFAULT_VIEWPORT);
  }, []);

  const pan = useCallback((dx: number, dy: number) => {
    setViewportState((prev) => ({
      xMin: prev.xMin - dx,
      xMax: prev.xMax - dx,
      yMin: prev.yMin - dy,
      yMax: prev.yMax - dy,
    }));
  }, []);

  const zoom = useCallback((factor: number, centerX?: number, centerY?: number) => {
    setViewportState((prev) => {
      const cx = centerX ?? (prev.xMin + prev.xMax) / 2;
      const cy = centerY ?? (prev.yMin + prev.yMax) / 2;

      const newXMin = cx - (cx - prev.xMin) * factor;
      const newXMax = cx + (prev.xMax - cx) * factor;
      const newYMin = cy - (cy - prev.yMin) * factor;
      const newYMax = cy + (prev.yMax - cy) * factor;

      return {
        xMin: newXMin,
        xMax: newXMax,
        yMin: newYMin,
        yMax: newYMax,
      };
    });
  }, []);

  return {
    functions,
    viewport,
    scale,
    addFunction,
    removeFunction,
    toggleFunctionVisibility,
    updateFunctionExpression,
    setViewport,
    setScale,
    resetViewport,
    pan,
    zoom,
  };
}
