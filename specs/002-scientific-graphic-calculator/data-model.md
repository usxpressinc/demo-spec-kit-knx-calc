# Data Model: Scientific & Graphic Calculator

**Feature**: 002-scientific-graphic-calculator  
**Date**: 2026-01-13  
**Status**: Complete

## Overview

This document defines the data entities, their attributes, relationships, and state transitions for the Scientific & Graphic Calculator feature. All types are defined in TypeScript.

---

## Core Entities

### 1. CalculatorMode

Represents the current operating mode of the calculator.

```typescript
type CalculatorMode = 'scientific' | 'graphing';
```

**Usage**: Determines which UI is displayed and which features are active.

---

### 2. AngleUnit

Represents the unit for trigonometric calculations.

```typescript
type AngleUnit = 'radians' | 'degrees';
```

**Default**: `'radians'`

---

### 3. Expression

A mathematical expression entered by the user for evaluation.

```typescript
interface Expression {
  id: string;                    // Unique identifier (UUID)
  raw: string;                   // Raw input string (e.g., "sin(45) + 2^3")
  timestamp: number;             // Unix timestamp when created
}
```

**Validation Rules**:
- `raw` must be non-empty
- `raw` must be parseable by math.js (validated on evaluation)

---

### 4. CalculationResult

The result of evaluating an expression.

```typescript
interface CalculationResult {
  expressionId: string;          // Reference to source Expression
  value: number | string;        // Numeric result or error message
  isError: boolean;              // True if evaluation failed
  errorMessage?: string;         // Human-readable error description
}
```

**State Transitions**:
- Expression entered → Evaluation attempted → Success (value) or Error (errorMessage)

---

### 5. HistoryEntry

A record in the calculation history.

```typescript
interface HistoryEntry {
  id: string;                    // Unique identifier
  expression: string;            // The input expression
  result: string;                // The displayed result (formatted)
  timestamp: number;             // When the calculation occurred
  mode: CalculatorMode;          // Which mode was active
}
```

**Lifecycle**:
- Created on successful calculation
- Persists for session duration
- Cleared on application close

---

### 6. GraphFunction

A mathematical function to be graphed.

```typescript
interface GraphFunction {
  id: string;                    // Unique identifier (1-5)
  expression: string;            // Function expression (e.g., "x^2", "sin(x)")
  color: string;                 // Hex color for rendering (e.g., "#FF5722")
  visible: boolean;              // Whether to render this function
  isValid: boolean;              // Whether expression parses successfully
  errorMessage?: string;         // Parse error if invalid
}
```

**Constraints**:
- Maximum 5 functions simultaneously
- Each function has a distinct color from predefined palette
- `expression` must contain variable `x`

**Color Palette** (default):
```typescript
const GRAPH_COLORS = [
  '#2196F3', // Blue
  '#FF5722', // Orange
  '#4CAF50', // Green
  '#9C27B0', // Purple
  '#FFC107', // Amber
];
```

---

### 7. GraphViewport

The visible region of the coordinate plane.

```typescript
interface GraphViewport {
  xMin: number;                  // Left bound
  xMax: number;                  // Right bound
  yMin: number;                  // Bottom bound
  yMax: number;                  // Top bound
}
```

**Default**:
```typescript
const DEFAULT_VIEWPORT: GraphViewport = {
  xMin: -10,
  xMax: 10,
  yMin: -10,
  yMax: 10,
};
```

**Constraints**:
- `xMin < xMax`
- `yMin < yMax`
- Zoom limits: range must be >= 0.001 and <= 1,000,000

---

### 8. GraphScale

The scale type for each axis.

```typescript
interface GraphScale {
  xScale: 'linear' | 'logarithmic';
  yScale: 'linear' | 'logarithmic';
}
```

**Default**: Both `'linear'`

**Constraints**:
- Logarithmic scale requires positive values only in that dimension

---

### 9. TracePoint

A point being traced on a graphed function.

```typescript
interface TracePoint {
  functionId: string;            // Which function is being traced
  x: number;                     // X coordinate
  y: number;                     // Computed Y coordinate
  isValid: boolean;              // False if y is undefined/NaN at this x
}
```

---

### 10. IntegralConfig

Configuration for definite integral calculation and visualization.

```typescript
interface IntegralConfig {
  functionId: string;            // Which function to integrate
  lowerBound: number;            // Lower limit (a)
  upperBound: number;            // Upper limit (b)
  isActive: boolean;             // Whether integral visualization is enabled
}
```

---

### 11. IntegralResult

The result of an integral calculation.

```typescript
interface IntegralResult {
  config: IntegralConfig;        // The configuration used
  value: number;                 // Computed integral value
  isError: boolean;              // True if calculation failed
  errorMessage?: string;         // Error description if failed
}
```

---

### 12. SummationConfig

Configuration for sigma notation summation.

```typescript
interface SummationConfig {
  expression: string;            // Expression to sum (e.g., "i^2")
  indexVariable: string;         // Index variable name (default: "i")
  lowerBound: number;            // Starting index (integer)
  upperBound: number;            // Ending index (integer)
}
```

**Validation Rules**:
- `lowerBound` and `upperBound` must be integers
- `lowerBound <= upperBound`
- `upperBound - lowerBound <= 10000` (iteration limit)

---

### 13. SummationResult

The result of a summation calculation.

```typescript
interface SummationResult {
  config: SummationConfig;       // The configuration used
  value: number;                 // Computed sum
  iterationCount: number;        // Number of iterations performed
  isError: boolean;              // True if calculation failed
  errorMessage?: string;         // Error description if failed
}
```

---

## Application State

### CalculatorState

The complete application state.

```typescript
interface CalculatorState {
  // Mode
  mode: CalculatorMode;
  angleUnit: AngleUnit;
  
  // Scientific Mode
  currentExpression: string;
  lastResult: CalculationResult | null;
  history: HistoryEntry[];
  
  // Graphing Mode
  functions: GraphFunction[];
  viewport: GraphViewport;
  scale: GraphScale;
  tracePoint: TracePoint | null;
  integral: IntegralConfig | null;
  integralResult: IntegralResult | null;
  
  // UI State
  isHistoryPanelOpen: boolean;
  isFunctionPanelOpen: boolean;
}
```

---

## State Transitions

### Mode Switching

```
Scientific Mode ←→ Graphing Mode
```
- Triggered by: Mode toggle control
- Preserves: `angleUnit`, `history`, `functions`
- Resets: `currentExpression` (scientific), `tracePoint` (graphing)

### Expression Evaluation (Scientific)

```
Empty → Input → Evaluating → Result/Error
                    ↓
                 History Entry Created (on success)
```

### Function Graphing

```
Empty Slot → Expression Entered → Validating → Valid/Invalid
                                      ↓
                                 Graph Rendered (if valid)
```

### Integral Calculation

```
Inactive → Bounds Set → Calculating → Result/Error
              ↓
         Area Shaded on Graph
```

---

## Relationships

```
CalculatorState
├── HistoryEntry[] (0..n)
├── GraphFunction[] (0..5)
│   └── TracePoint (0..1 per function)
├── IntegralConfig (0..1)
│   └── IntegralResult (0..1)
└── SummationConfig (transient, evaluated immediately)
    └── SummationResult (transient)
```

---

## Validation Summary

| Entity | Field | Rule |
|--------|-------|------|
| Expression | raw | Non-empty, parseable |
| GraphFunction | expression | Contains 'x', parseable |
| GraphFunction | count | Maximum 5 |
| GraphViewport | bounds | min < max, within zoom limits |
| SummationConfig | bounds | Integers, lower <= upper, range <= 10000 |
| IntegralConfig | bounds | lower < upper (typically) |
