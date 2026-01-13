# Research: Basic Calculator Setup

**Feature**: 001-basic-calculator  
**Date**: 2026-01-13  
**Status**: Complete

## Overview

This document captures research decisions for the basic calculator implementation. Since the technical stack is well-defined in the constitution (React + Vite, MUI, TypeScript, Vitest, Playwright), research focuses on implementation patterns and best practices.

## Research Topics

### 1. Expression Evaluation Strategy

**Decision**: Use a simple recursive descent parser or leverage JavaScript's built-in capabilities with safety guards.

**Rationale**: 
- For basic arithmetic with operator precedence, a shunting-yard algorithm or recursive descent parser is sufficient
- Avoid `eval()` for security reasons
- Keep implementation simple per YAGNI principle

**Alternatives Considered**:
- `eval()` - Rejected due to security risks
- Math.js library - Rejected as overkill for basic arithmetic; adds dependency
- Custom tokenizer + AST - Considered but deferred; simple approach first

**Implementation Approach**:
- Tokenize expression into numbers and operators
- Apply operator precedence (*, / before +, -)
- Handle edge cases: division by zero, overflow, decimal precision

### 2. MUI Calculator Button Layout

**Decision**: Use MUI `Grid` component with `Button` components styled for calculator appearance.

**Rationale**:
- MUI Grid provides responsive layout without custom CSS
- MUI Button handles accessibility (focus, keyboard) automatically
- Dark theme via ThemeProvider aligns with constitution

**Layout Structure**:
```
[  Display Area (spans full width)  ]
[ C ] [ ± ] [ % ] [ ÷ ]
[ 7 ] [ 8 ] [ 9 ] [ × ]
[ 4 ] [ 5 ] [ 6 ] [ - ]
[ 1 ] [ 2 ] [ 3 ] [ + ]
[   0   ] [ . ] [ = ]
```

**Note**: ± and % buttons are out of scope for MVP but layout accommodates future additions.

### 3. State Management Pattern

**Decision**: Use a custom React hook (`useCalculator`) with `useReducer` for state management.

**Rationale**:
- `useReducer` handles complex state transitions cleanly
- Custom hook encapsulates all calculator logic
- No external state library needed (Redux, Zustand) per YAGNI
- Easily testable in isolation

**State Shape**:
```typescript
interface CalculatorState {
  expression: string;      // Current expression being built
  display: string;         // What's shown to user
  hasError: boolean;       // Error state flag
  lastResult: string | null; // Previous calculation result
}
```

### 4. Decimal Precision Handling

**Decision**: Use `Number.toFixed(8)` with trailing zero trimming.

**Rationale**:
- JavaScript's native number handling is sufficient for 15-digit precision
- `toFixed(8)` ensures consistent decimal places
- Trim trailing zeros for cleaner display (e.g., "6" not "6.00000000")

**Implementation**:
```typescript
const formatResult = (num: number): string => {
  if (!Number.isFinite(num)) return 'Error';
  if (Math.abs(num) > 999999999999999) return 'Overflow';
  return parseFloat(num.toFixed(8)).toString();
};
```

### 5. Testing Strategy

**Decision**: Unit tests for logic, E2E tests for user journeys.

**Rationale**:
- Vitest for fast unit tests on `evaluate.ts` and `useCalculator.ts`
- Playwright E2E tests cover all acceptance scenarios from spec
- TDD: Write tests first, then implement

**Test Distribution**:
- **Unit Tests** (~15-20): Expression evaluation, state transitions, edge cases
- **E2E Tests** (~10): User stories 1-4 acceptance scenarios

### 6. Vite + React + TypeScript Setup

**Decision**: Use `npm create vite@latest` with React-TS template, then add MUI and testing deps.

**Rationale**:
- Official Vite template provides optimal defaults
- TypeScript strict mode per constitution
- Add dependencies incrementally to maintain audit compliance

**Dependencies**:
```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "@mui/material": "^5.x",
    "@emotion/react": "^11.x",
    "@emotion/styled": "^11.x"
  },
  "devDependencies": {
    "typescript": "^5.x",
    "vite": "^5.x",
    "@vitejs/plugin-react": "^4.x",
    "vitest": "^1.x",
    "@testing-library/react": "^14.x",
    "@playwright/test": "^1.x",
    "eslint": "^8.x",
    "prettier": "^3.x"
  }
}
```

## Unresolved Items

None - all technical decisions resolved for MVP scope.

## References

- [MUI Grid Documentation](https://mui.com/material-ui/react-grid/)
- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Vite React Template](https://vitejs.dev/guide/)
