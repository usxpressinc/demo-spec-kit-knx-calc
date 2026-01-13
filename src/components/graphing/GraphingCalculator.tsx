import { useState, useCallback, useMemo } from 'react';
import { Box, Paper } from '@mui/material';
import { GraphCanvas } from './GraphCanvas';
import { FunctionInput } from './FunctionInput';
import { FunctionList } from './FunctionList';
import { GraphControls } from './GraphControls';
import { CoordinateDisplay } from './CoordinateDisplay';
import { IntegralPanel } from './IntegralPanel';
import { ScaleControls } from './ScaleControls';
import { useGraph } from '../../hooks/useGraph';
import { IntegralCalculator } from '../../services/integralCalculator';
import type { IntegralConfig, IntegralResult } from '../../types/graph';

export function GraphingCalculator() {
  const {
    functions,
    viewport,
    scale,
    addFunction,
    removeFunction,
    toggleFunctionVisibility,
    pan,
    zoom,
    resetViewport,
    setScale,
  } = useGraph();

  const [hoverCoords, setHoverCoords] = useState<{ x: number; y: number } | null>(null);
  const [integralResult, setIntegralResult] = useState<IntegralResult | null>(null);
  const [integralConfig, setIntegralConfig] = useState<IntegralConfig | null>(null);

  const integralCalculator = useMemo(() => new IntegralCalculator(), []);

  const handleZoomIn = useCallback(() => {
    zoom(0.8);
  }, [zoom]);

  const handleZoomOut = useCallback(() => {
    zoom(1.25);
  }, [zoom]);

  const handlePointHover = useCallback((x: number, y: number) => {
    setHoverCoords({ x, y });
  }, []);

  const handleCalculateIntegral = useCallback((config: IntegralConfig): IntegralResult => {
    const result = integralCalculator.calculate(config);
    setIntegralResult(result);
    setIntegralConfig(config);
    return result;
  }, [integralCalculator]);

  const handleClearIntegral = useCallback(() => {
    setIntegralResult(null);
    setIntegralConfig(null);
  }, []);

  return (
    <Paper
      elevation={8}
      sx={{
        p: 2,
        borderRadius: 2,
        width: '100%',
        maxWidth: 600,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <GraphCanvas
          functions={functions}
          viewport={viewport}
          scale={scale}
          onPan={pan}
          onZoom={zoom}
          onPointHover={handlePointHover}
          integralConfig={integralConfig}
        />
        <CoordinateDisplay x={hoverCoords?.x ?? null} y={hoverCoords?.y ?? null} />
        <GraphControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onReset={resetViewport}
        />
        <ScaleControls scale={scale} onScaleChange={setScale} />
        <FunctionInput
          onAddFunction={addFunction}
          disabled={functions.length >= 5}
        />
        <FunctionList
          functions={functions}
          onRemove={removeFunction}
          onToggleVisibility={toggleFunctionVisibility}
        />
        <IntegralPanel
          functions={functions}
          onCalculate={handleCalculateIntegral}
          result={integralResult}
          onClear={handleClearIntegral}
        />
      </Box>
    </Paper>
  );
}
