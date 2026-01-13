# Component Contracts: Scientific & Graphic Calculator

**Feature**: 002-scientific-graphic-calculator  
**Date**: 2026-01-13

## Overview

This document defines the component interfaces (props, events, and responsibilities) for the Scientific & Graphic Calculator feature. All components use MUI and follow the dark theme.

---

## Common Components

### ModeToggle

Switches between scientific and graphing calculator modes.

```typescript
interface ModeToggleProps {
  currentMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
}
```

**Responsibilities**:
- Display current mode indicator
- Provide accessible toggle control
- Emit mode change events

**MUI Components**: `ToggleButtonGroup`, `ToggleButton`

---

### Display

Shows the current expression and result.

```typescript
interface DisplayProps {
  expression: string;
  result: string | null;
  error: string | null;
  angleUnit: AngleUnit;
  onAngleUnitChange: (unit: AngleUnit) => void;
}
```

**Responsibilities**:
- Render expression with proper formatting
- Show result or error state
- Display and toggle angle unit indicator (RAD/DEG)

**MUI Components**: `Paper`, `Typography`, `Chip`

---

### HistoryPanel

Displays calculation history for the session.

```typescript
interface HistoryPanelProps {
  entries: HistoryEntry[];
  isOpen: boolean;
  onClose: () => void;
  onEntrySelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}
```

**Responsibilities**:
- List history entries in reverse chronological order
- Allow selection to reuse expression
- Provide clear history action

**MUI Components**: `Drawer`, `List`, `ListItem`, `IconButton`

---

### ErrorBoundary

Catches and displays errors gracefully.

```typescript
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}
```

**Responsibilities**:
- Catch rendering errors
- Display user-friendly error message
- Provide recovery action

---

## Scientific Calculator Components

### ScientificKeypad

The main input keypad for scientific calculator mode.

```typescript
interface ScientificKeypadProps {
  onInput: (value: string) => void;
  onEvaluate: () => void;
  onClear: () => void;
  onBackspace: () => void;
  disabled?: boolean;
}
```

**Responsibilities**:
- Render numeric keys (0-9, decimal)
- Render operator keys (+, -, ×, ÷, ^)
- Render function keys (sin, cos, tan, log, ln, √, !, etc.)
- Render control keys (=, C, ⌫, (, ))
- Handle keyboard input passthrough

**MUI Components**: `Grid`, `Button`

**Button Categories**:
| Category | Keys |
|----------|------|
| Numbers | 0-9, . |
| Operators | +, -, ×, ÷, ^, % |
| Trig | sin, cos, tan, sin⁻¹, cos⁻¹, tan⁻¹ |
| Log | log, ln, logₓ |
| Other | √, x², xʸ, !, π, e |
| Control | =, C, ⌫, (, ), Ans |

---

### FunctionButtons

Secondary panel for scientific functions.

```typescript
interface FunctionButtonsProps {
  onFunction: (fn: string) => void;
  angleUnit: AngleUnit;
}
```

**Responsibilities**:
- Provide access to less common functions
- Show inverse trig functions
- Provide constants (π, e)

---

## Graphing Calculator Components

### GraphCanvas

The main 2D graphing surface.

```typescript
interface GraphCanvasProps {
  functions: GraphFunction[];
  viewport: GraphViewport;
  scale: GraphScale;
  tracePoint: TracePoint | null;
  integral: IntegralResult | null;
  onViewportChange: (viewport: GraphViewport) => void;
  onTracePointChange: (point: TracePoint | null) => void;
}
```

**Responsibilities**:
- Render coordinate plane with gridlines and axes
- Plot all visible functions with assigned colors
- Handle pan (drag) and zoom (scroll/pinch) gestures
- Render trace point indicator
- Shade integral area when active
- Support logarithmic scale rendering

**Implementation**: HTML5 Canvas with React ref

---

### FunctionInput

Input field for entering graph functions.

```typescript
interface FunctionInputProps {
  function: GraphFunction;
  index: number;
  onExpressionChange: (id: string, expression: string) => void;
  onVisibilityToggle: (id: string) => void;
  onRemove: (id: string) => void;
}
```

**Responsibilities**:
- Text input for function expression
- Color indicator
- Visibility toggle
- Remove button
- Validation feedback (error state)

**MUI Components**: `TextField`, `IconButton`, `Chip`

---

### FunctionList

Container for multiple function inputs.

```typescript
interface FunctionListProps {
  functions: GraphFunction[];
  onAdd: () => void;
  onUpdate: (id: string, expression: string) => void;
  onToggleVisibility: (id: string) => void;
  onRemove: (id: string) => void;
  maxFunctions: number;
}
```

**Responsibilities**:
- Render list of FunctionInput components
- Add function button (disabled at max)
- Show function count (e.g., "3/5")

**MUI Components**: `Stack`, `Button`

---

### GraphControls

Controls for graph viewport and settings.

```typescript
interface GraphControlsProps {
  viewport: GraphViewport;
  scale: GraphScale;
  onViewportReset: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onScaleChange: (scale: GraphScale) => void;
}
```

**Responsibilities**:
- Zoom in/out buttons
- Reset viewport button
- Scale type toggles (linear/log for each axis)

**MUI Components**: `ButtonGroup`, `IconButton`, `ToggleButton`

---

### IntegralPanel

Controls for definite integral calculation.

```typescript
interface IntegralPanelProps {
  functions: GraphFunction[];
  config: IntegralConfig | null;
  result: IntegralResult | null;
  onConfigChange: (config: IntegralConfig | null) => void;
}
```

**Responsibilities**:
- Function selector dropdown
- Lower/upper bound inputs
- Enable/disable toggle
- Display calculated result

**MUI Components**: `Select`, `TextField`, `Switch`, `Typography`

---

### SummationDialog

Dialog for entering summation parameters.

```typescript
interface SummationDialogProps {
  open: boolean;
  onClose: () => void;
  onCalculate: (config: SummationConfig) => void;
  result: SummationResult | null;
}
```

**Responsibilities**:
- Expression input
- Index variable input
- Lower/upper bound inputs
- Calculate button
- Result display

**MUI Components**: `Dialog`, `TextField`, `Button`, `Typography`

---

### CoordinateDisplay

Shows current trace point coordinates.

```typescript
interface CoordinateDisplayProps {
  point: TracePoint | null;
}
```

**Responsibilities**:
- Display x, y coordinates
- Show "undefined" for invalid points
- Format numbers appropriately

**MUI Components**: `Paper`, `Typography`

---

## Hooks

### useCalculator

Main hook for scientific calculator logic.

```typescript
interface UseCalculatorReturn {
  expression: string;
  result: CalculationResult | null;
  history: HistoryEntry[];
  angleUnit: AngleUnit;
  setExpression: (expr: string) => void;
  appendToExpression: (value: string) => void;
  evaluate: () => void;
  clear: () => void;
  backspace: () => void;
  setAngleUnit: (unit: AngleUnit) => void;
  clearHistory: () => void;
}
```

---

### useGraph

Main hook for graphing calculator logic.

```typescript
interface UseGraphReturn {
  functions: GraphFunction[];
  viewport: GraphViewport;
  scale: GraphScale;
  tracePoint: TracePoint | null;
  addFunction: () => void;
  updateFunction: (id: string, expression: string) => void;
  removeFunction: (id: string) => void;
  toggleFunctionVisibility: (id: string) => void;
  setViewport: (viewport: GraphViewport) => void;
  resetViewport: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  setScale: (scale: GraphScale) => void;
  setTracePoint: (point: TracePoint | null) => void;
}
```

---

### useIntegral

Hook for integral calculation.

```typescript
interface UseIntegralReturn {
  config: IntegralConfig | null;
  result: IntegralResult | null;
  setConfig: (config: IntegralConfig | null) => void;
  calculate: () => void;
}
```

---

### useSummation

Hook for summation calculation.

```typescript
interface UseSummationReturn {
  calculate: (config: SummationConfig) => SummationResult;
}
```

---

## Services

### ExpressionParser

```typescript
interface ExpressionParser {
  parse(expression: string): ParseResult;
  evaluate(expression: string, scope?: Record<string, number>): EvaluationResult;
  setAngleUnit(unit: AngleUnit): void;
}
```

---

### GraphRenderer

```typescript
interface GraphRenderer {
  render(
    ctx: CanvasRenderingContext2D,
    functions: GraphFunction[],
    viewport: GraphViewport,
    scale: GraphScale,
    options?: RenderOptions
  ): void;
  
  renderIntegral(
    ctx: CanvasRenderingContext2D,
    fn: GraphFunction,
    bounds: { lower: number; upper: number },
    viewport: GraphViewport
  ): void;
}
```

---

### IntegralCalculator

```typescript
interface IntegralCalculator {
  calculate(
    expression: string,
    lowerBound: number,
    upperBound: number,
    tolerance?: number
  ): IntegralResult;
}
```

---

### SummationCalculator

```typescript
interface SummationCalculator {
  calculate(config: SummationConfig): SummationResult;
}
```
