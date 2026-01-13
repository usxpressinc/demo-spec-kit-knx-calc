# Research: Scientific & Graphic Calculator

**Feature**: 002-scientific-graphic-calculator  
**Date**: 2026-01-13  
**Status**: Complete

## Research Tasks

This document resolves all NEEDS CLARIFICATION items from the Technical Context and documents technology decisions with rationale.

---

## 1. Math Expression Parser

**Question**: Which library should be used for parsing and evaluating mathematical expressions?

### Options Evaluated

| Library | Bundle Size | Features | Maintenance | Security |
|---------|-------------|----------|-------------|----------|
| **math.js** | ~150KB min | Full math library, expression parser, symbolic math, units | Active, well-maintained | No known CVEs |
| **expr-eval** | ~15KB min | Lightweight expression parser, custom functions | Moderate maintenance | No known CVEs |
| **Custom** | Variable | Full control, minimal footprint | Self-maintained | N/A |

### Decision: **math.js**

**Rationale**:
- Comprehensive support for all required operations: trigonometric (sin, cos, tan, inverses), logarithmic (log, ln, custom base), exponentiation, factorial, summation
- Built-in support for both radians and degrees via configuration
- Expression parsing with proper operator precedence
- Symbolic differentiation capabilities (useful for future derivative features)
- Active maintenance with regular updates
- Well-documented API
- TypeScript type definitions available (@types/mathjs)

**Alternatives Rejected**:
- **expr-eval**: Smaller bundle but lacks built-in summation, factorial, and degree/radian toggle. Would require significant custom implementation.
- **Custom parser**: Higher development effort, risk of edge case bugs, not justified given mature library availability.

**Integration Notes**:
- Import only required functions to minimize bundle impact
- Configure angle unit (radians default) at initialization
- Wrap in service layer for testability

---

## 2. Graphing Library

**Question**: Which library should be used for 2D function graphing with interactive features?

### Options Evaluated

| Library | Bundle Size | 2D Graphing | Pan/Zoom | Touch | Customization | React Integration |
|---------|-------------|-------------|----------|-------|---------------|-------------------|
| **Recharts** | ~45KB | Charts only | Limited | Basic | Moderate | Native React |
| **visx** | ~30KB (modular) | Low-level primitives | Manual | Manual | High | React-based |
| **Plotly.js** | ~1MB+ | Full graphing | Built-in | Built-in | High | React wrapper |
| **Function Plot** | ~50KB | Math functions | Built-in | Limited | Moderate | Vanilla JS |
| **Custom Canvas/SVG** | Minimal | Full control | Manual | Manual | Full | Manual |

### Decision: **Custom Canvas with math.js**

**Rationale**:
- **Performance**: Canvas rendering provides 60fps for real-time graph updates during pan/zoom
- **Bundle size**: Avoids large library overhead (Plotly.js is 1MB+)
- **Control**: Full control over rendering for integral shading, point tracing, and logarithmic scales
- **Touch support**: Can implement touch gestures exactly as needed for responsive design
- **MUI integration**: No styling conflicts with MUI dark theme
- **Simplicity**: Direct implementation aligns with YAGNI principle - build only what's needed

**Implementation Approach**:
1. Use HTML5 Canvas for graph rendering (performance)
2. math.js for function evaluation at sample points
3. Custom pan/zoom handlers with touch event support
4. SVG overlay for interactive elements (trace point, axis labels) if needed

**Alternatives Rejected**:
- **Plotly.js**: Excellent features but 1MB+ bundle size violates simplicity principle; overkill for requirements
- **Recharts**: Designed for data charts, not mathematical function plotting; lacks continuous function rendering
- **visx**: Low-level primitives require significant implementation effort similar to custom, without canvas performance benefits
- **Function Plot**: Limited touch support and React integration; would require wrapper

**Integration Notes**:
- Create `GraphCanvas` component wrapping canvas element
- Use `useRef` for canvas access, `useEffect` for rendering
- Implement `useGraphInteraction` hook for pan/zoom/trace state
- Sample function at appropriate resolution based on viewport

---

## 3. Integral Calculation Method

**Question**: How should definite integrals be calculated numerically?

### Decision: **Simpson's Rule (Adaptive)**

**Rationale**:
- Good balance of accuracy and performance for smooth functions
- Handles polynomial, trigonometric, exponential, and logarithmic functions well
- Can be implemented with adaptive subdivision for better accuracy near discontinuities
- math.js provides numerical integration utilities that can be leveraged

**Implementation**:
```typescript
// Pseudocode for adaptive Simpson's rule
function integrate(f: (x: number) => number, a: number, b: number, tolerance: number): number
```

**Fallback**: For functions with discontinuities or asymptotes, detect and handle gracefully with error messaging.

---

## 4. Summation Implementation

**Question**: How should sigma notation summations be implemented?

### Decision: **Direct iteration with math.js expression evaluation**

**Rationale**:
- Parse summation expression once, evaluate for each index value
- math.js `evaluate()` with scope for index variable
- Simple loop from lower to upper bound
- Handle large summations with iteration limit (prevent UI freeze)

**Implementation Notes**:
- Maximum iteration limit: 10,000 (configurable)
- Display warning for large summations
- Use Web Worker for summations > 1,000 iterations to prevent UI blocking

---

## 5. Responsive Graph Rendering

**Question**: How should the graph canvas handle different screen sizes?

### Decision: **ResizeObserver with debounced re-render**

**Rationale**:
- Canvas must be resized to match container dimensions
- ResizeObserver provides efficient resize detection
- Debounce re-render to prevent excessive redraws during resize
- Maintain aspect ratio or allow flexible sizing based on container

**Implementation**:
- Use `ResizeObserver` in `useEffect`
- Debounce resize handler (100ms)
- Store canvas dimensions in state
- Re-render graph on dimension change

---

## 6. Touch Gesture Handling

**Question**: How should touch gestures be implemented for graph interaction?

### Decision: **Native touch events with gesture recognition**

**Rationale**:
- Single touch: pan (drag)
- Pinch (two-finger): zoom
- Tap: place trace point
- Long press: show coordinates tooltip
- No external gesture library needed for these basic gestures

**Implementation**:
- Track touch points in state
- Calculate pinch distance delta for zoom
- Use `touchstart`, `touchmove`, `touchend` events
- Pointer events as fallback for unified mouse/touch handling

---

## Summary of Technology Decisions

| Component | Decision | Key Reason |
|-----------|----------|------------|
| Expression Parser | math.js | Comprehensive math support, active maintenance |
| Graphing | Custom Canvas | Performance, bundle size, full control |
| Integral Calculation | Simpson's Rule (adaptive) | Accuracy/performance balance |
| Summation | Direct iteration + math.js | Simple, effective |
| Resize Handling | ResizeObserver + debounce | Efficient, modern API |
| Touch Gestures | Native touch events | Lightweight, sufficient for needs |

---

## Dependencies to Add

```json
{
  "dependencies": {
    "mathjs": "^12.0.0"
  },
  "devDependencies": {
    "@types/mathjs": "^9.4.2"
  }
}
```

**Note**: math.js types are bundled in recent versions; verify if @types/mathjs is still needed.

---

## Security Validation

All proposed dependencies will be validated with `npm audit` before installation per constitution requirements.
