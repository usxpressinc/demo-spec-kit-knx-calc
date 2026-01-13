import type { GraphFunction, GraphViewport, GraphScale, IntegralConfig } from '../types/graph';
import { ExpressionParser } from './expressionParser';

export interface GraphRendererOptions {
  width: number;
  height: number;
  viewport: GraphViewport;
  scale: GraphScale;
  gridColor?: string;
  axisColor?: string;
  backgroundColor?: string;
}

export class GraphRenderer {
  private ctx: CanvasRenderingContext2D;
  private parser: ExpressionParser;
  private options: GraphRendererOptions;

  constructor(ctx: CanvasRenderingContext2D, options: GraphRendererOptions) {
    this.ctx = ctx;
    this.parser = new ExpressionParser();
    this.options = {
      gridColor: '#333',
      axisColor: '#666',
      backgroundColor: '#1e1e1e',
      ...options,
    };
  }

  updateOptions(options: Partial<GraphRendererOptions>): void {
    this.options = { ...this.options, ...options };
  }

  clear(): void {
    const { width, height, backgroundColor } = this.options;
    this.ctx.fillStyle = backgroundColor!;
    this.ctx.fillRect(0, 0, width, height);
  }

  render(functions: GraphFunction[], integralConfig?: IntegralConfig): void {
    this.clear();
    this.drawGrid();
    this.drawAxes();
    this.drawAxisLabels();

    for (const fn of functions) {
      if (fn.visible && fn.isValid) {
        this.drawFunction(fn);

        // Draw integral shading if configured for this function
        if (integralConfig && integralConfig.functionId === fn.id && integralConfig.isActive) {
          this.drawIntegralShading(fn, integralConfig);
        }
      }
    }
  }

  private drawIntegralShading(fn: GraphFunction, config: IntegralConfig): void {
    const { width, viewport } = this.options;
    const { xMin, xMax } = viewport;
    const { lowerBound, upperBound } = config;

    // Clamp bounds to viewport
    const drawLower = Math.max(lowerBound, xMin);
    const drawUpper = Math.min(upperBound, xMax);

    if (drawLower >= drawUpper) return;

    const step = (xMax - xMin) / width;

    this.ctx.fillStyle = fn.color + '40'; // Add transparency
    this.ctx.beginPath();

    // Start at lower bound on x-axis
    const { sx: startSx, sy: startSy } = this.worldToScreen(drawLower, 0);
    this.ctx.moveTo(startSx, startSy);

    // Draw along the function
    for (let x = drawLower; x <= drawUpper; x += step) {
      const y = this.parser.evaluateFunction(fn.expression, x);
      if (isFinite(y) && !isNaN(y)) {
        const { sx, sy } = this.worldToScreen(x, y);
        this.ctx.lineTo(sx, sy);
      }
    }

    // Close back to x-axis
    const { sx: endSx, sy: endSy } = this.worldToScreen(drawUpper, 0);
    this.ctx.lineTo(endSx, endSy);
    this.ctx.closePath();
    this.ctx.fill();
  }

  private worldToScreen(x: number, y: number): { sx: number; sy: number } {
    const { width, height, viewport } = this.options;
    const { xMin, xMax, yMin, yMax } = viewport;

    const sx = ((x - xMin) / (xMax - xMin)) * width;
    const sy = height - ((y - yMin) / (yMax - yMin)) * height;

    return { sx, sy };
  }

  private screenToWorld(sx: number, sy: number): { x: number; y: number } {
    const { width, height, viewport } = this.options;
    const { xMin, xMax, yMin, yMax } = viewport;

    const x = (sx / width) * (xMax - xMin) + xMin;
    const y = ((height - sy) / height) * (yMax - yMin) + yMin;

    return { x, y };
  }

  private drawGrid(): void {
    const { width, height, viewport, gridColor } = this.options;
    const { xMin, xMax, yMin, yMax } = viewport;

    this.ctx.strokeStyle = gridColor!;
    this.ctx.lineWidth = 0.5;

    // Calculate grid spacing
    const xRange = xMax - xMin;
    const yRange = yMax - yMin;
    const xStep = this.calculateGridStep(xRange);
    const yStep = this.calculateGridStep(yRange);

    // Vertical grid lines
    const xStart = Math.ceil(xMin / xStep) * xStep;
    for (let x = xStart; x <= xMax; x += xStep) {
      const { sx } = this.worldToScreen(x, 0);
      this.ctx.beginPath();
      this.ctx.moveTo(sx, 0);
      this.ctx.lineTo(sx, height);
      this.ctx.stroke();
    }

    // Horizontal grid lines
    const yStart = Math.ceil(yMin / yStep) * yStep;
    for (let y = yStart; y <= yMax; y += yStep) {
      const { sy } = this.worldToScreen(0, y);
      this.ctx.beginPath();
      this.ctx.moveTo(0, sy);
      this.ctx.lineTo(width, sy);
      this.ctx.stroke();
    }
  }

  private drawAxes(): void {
    const { width, height, viewport, axisColor } = this.options;
    const { xMin, xMax, yMin, yMax } = viewport;

    this.ctx.strokeStyle = axisColor!;
    this.ctx.lineWidth = 1.5;

    // X-axis (y = 0)
    if (yMin <= 0 && yMax >= 0) {
      const { sy } = this.worldToScreen(0, 0);
      this.ctx.beginPath();
      this.ctx.moveTo(0, sy);
      this.ctx.lineTo(width, sy);
      this.ctx.stroke();
    }

    // Y-axis (x = 0)
    if (xMin <= 0 && xMax >= 0) {
      const { sx } = this.worldToScreen(0, 0);
      this.ctx.beginPath();
      this.ctx.moveTo(sx, 0);
      this.ctx.lineTo(sx, height);
      this.ctx.stroke();
    }
  }

  private drawAxisLabels(): void {
    const { viewport } = this.options;
    const { xMin, xMax, yMin, yMax } = viewport;

    this.ctx.fillStyle = '#888';
    this.ctx.font = '10px monospace';

    const xRange = xMax - xMin;
    const yRange = yMax - yMin;
    const xStep = this.calculateGridStep(xRange);
    const yStep = this.calculateGridStep(yRange);

    // X-axis labels
    const xStart = Math.ceil(xMin / xStep) * xStep;
    for (let x = xStart; x <= xMax; x += xStep) {
      if (Math.abs(x) > 0.001) {
        const { sx, sy } = this.worldToScreen(x, 0);
        const labelY = yMin <= 0 && yMax >= 0 ? sy + 12 : this.options.height - 5;
        this.ctx.fillText(this.formatNumber(x), sx - 10, labelY);
      }
    }

    // Y-axis labels
    const yStart = Math.ceil(yMin / yStep) * yStep;
    for (let y = yStart; y <= yMax; y += yStep) {
      if (Math.abs(y) > 0.001) {
        const { sx, sy } = this.worldToScreen(0, y);
        const labelX = xMin <= 0 && xMax >= 0 ? sx + 5 : 5;
        this.ctx.fillText(this.formatNumber(y), labelX, sy + 3);
      }
    }
  }

  private drawFunction(fn: GraphFunction): void {
    const { width, viewport } = this.options;
    const { xMin, xMax } = viewport;

    this.ctx.strokeStyle = fn.color;
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();

    const step = (xMax - xMin) / width;
    let isFirstPoint = true;
    let lastY: number | null = null;

    for (let sx = 0; sx <= width; sx++) {
      const x = xMin + sx * step;
      const y = this.parser.evaluateFunction(fn.expression, x);

      if (isFinite(y) && !isNaN(y)) {
        const { sy } = this.worldToScreen(x, y);

        // Check for discontinuity (large jump)
        if (lastY !== null && Math.abs(y - lastY) > (viewport.yMax - viewport.yMin) * 0.5) {
          isFirstPoint = true;
        }

        if (isFirstPoint) {
          this.ctx.moveTo(sx, sy);
          isFirstPoint = false;
        } else {
          this.ctx.lineTo(sx, sy);
        }
        lastY = y;
      } else {
        isFirstPoint = true;
        lastY = null;
      }
    }

    this.ctx.stroke();
  }

  private calculateGridStep(range: number): number {
    const targetLines = 10;
    const rawStep = range / targetLines;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const normalized = rawStep / magnitude;

    let step: number;
    if (normalized < 1.5) step = 1;
    else if (normalized < 3) step = 2;
    else if (normalized < 7) step = 5;
    else step = 10;

    return step * magnitude;
  }

  private formatNumber(n: number): string {
    if (Math.abs(n) >= 1000 || (Math.abs(n) < 0.01 && n !== 0)) {
      return n.toExponential(1);
    }
    return n.toFixed(Math.abs(n) < 1 ? 2 : 1).replace(/\.?0+$/, '');
  }

  getPointAt(sx: number, sy: number): { x: number; y: number } {
    return this.screenToWorld(sx, sy);
  }
}
