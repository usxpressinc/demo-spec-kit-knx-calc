import { useRef, useEffect, useCallback } from 'react';
import { Box } from '@mui/material';
import type { GraphFunction, GraphViewport, GraphScale, IntegralConfig } from '../../types/graph';
import { GraphRenderer } from '../../services/graphRenderer';

interface GraphCanvasProps {
  functions: GraphFunction[];
  viewport: GraphViewport;
  scale: GraphScale;
  onPan?: (dx: number, dy: number) => void;
  onZoom?: (factor: number, centerX?: number, centerY?: number) => void;
  onPointHover?: (x: number, y: number) => void;
  integralConfig?: IntegralConfig | null;
}

export function GraphCanvas({
  functions,
  viewport,
  scale,
  onPan,
  onZoom,
  onPointHover,
  integralConfig,
}: GraphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<GraphRenderer | null>(null);
  const isDraggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const initRenderer = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    rendererRef.current = new GraphRenderer(ctx, {
      width: rect.width,
      height: rect.height,
      viewport,
      scale,
    });
  }, [viewport, scale]);

  useEffect(() => {
    initRenderer();

    const handleResize = () => {
      initRenderer();
      if (rendererRef.current) {
        rendererRef.current.render(functions);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [initRenderer, functions]);

  useEffect(() => {
    if (rendererRef.current) {
      rendererRef.current.updateOptions({ viewport, scale });
      rendererRef.current.render(functions, integralConfig ?? undefined);
    }
  }, [functions, viewport, scale, integralConfig]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDraggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      if (isDraggingRef.current && onPan) {
        const dx = e.clientX - lastPosRef.current.x;
        const dy = e.clientY - lastPosRef.current.y;

        const rect = canvas.getBoundingClientRect();
        const xRange = viewport.xMax - viewport.xMin;
        const yRange = viewport.yMax - viewport.yMin;

        const worldDx = (dx / rect.width) * xRange;
        const worldDy = -(dy / rect.height) * yRange;

        onPan(worldDx, worldDy);
        lastPosRef.current = { x: e.clientX, y: e.clientY };
      } else if (onPointHover && rendererRef.current) {
        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        const { x, y } = rendererRef.current.getPointAt(sx, sy);
        onPointHover(x, y);
      }
    },
    [onPan, onPointHover, viewport]
  );

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  const handleMouseLeave = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      if (!onZoom || !canvasRef.current || !rendererRef.current) return;

      const rect = canvasRef.current.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const { x, y } = rendererRef.current.getPointAt(sx, sy);

      const factor = e.deltaY > 0 ? 1.1 : 0.9;
      onZoom(factor, x, y);
    },
    [onZoom]
  );

  return (
    <Box
      ref={containerRef}
      data-testid="graph-canvas"
      sx={{
        width: '100%',
        height: 300,
        bgcolor: 'background.paper',
        borderRadius: 1,
        overflow: 'hidden',
        cursor: 'crosshair',
        '&:active': { cursor: 'grabbing' },
      }}
    >
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onWheel={handleWheel}
        style={{ display: 'block' }}
      />
    </Box>
  );
}
