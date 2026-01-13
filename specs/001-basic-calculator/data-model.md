# Data Model: Basic Calculator Setup

**Feature**: 001-basic-calculator  
**Date**: 2026-01-13  
**Status**: Complete

## Overview

This document defines the data structures and state management for the basic calculator. Since this is a client-side only application with no persistence, the "data model" focuses on runtime state and type definitions.

## Core Types

### CalculatorState

The primary state object managed by the `useCalculator` hook.

```typescript
interface CalculatorState {
  /** Current expression being built (e.g., "5+3*2") */
  expression: string;
  
  /** What's displayed to the user */
  display: string;
  
  /** Whether the calculator is in an error state */
  hasError: boolean;
  
  /** Result of the last successful calculation (for chaining) */
  lastResult: string | null;
  
  /** Whether we just evaluated (affects next input behavior) */
  justEvaluated: boolean;
}
```

### CalculatorAction

Actions that can modify calculator state (for useReducer).

```typescript
type CalculatorAction =
  | { type: 'DIGIT'; payload: string }      // 0-9
  | { type: 'OPERATOR'; payload: string }   // +, -, *, /
  | { type: 'DECIMAL' }                     // .
  | { type: 'EQUALS' }                      // =
  | { type: 'CLEAR' }                       // C (clear current)
  | { type: 'ALL_CLEAR' }                   // AC (reset all)
  | { type: 'ERROR'; payload: string };     // Set error state
```

### Token

Represents a parsed element of an expression.

```typescript
type TokenType = 'number' | 'operator';

interface Token {
  type: TokenType;
  value: string;
}
```

### Operator

Supported operators with precedence.

```typescript
type Operator = '+' | '-' | '*' | '/';

const OPERATOR_PRECEDENCE: Record<Operator, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
};
```

## State Transitions

### Initial State

```typescript
const initialState: CalculatorState = {
  expression: '',
  display: '0',
  hasError: false,
  lastResult: null,
  justEvaluated: false,
};
```

### Transition Rules

| Current State | Action | Next State |
|---------------|--------|------------|
| Any | DIGIT | Append digit to expression; update display |
| hasError=true | DIGIT | Clear error; start new expression |
| justEvaluated=true | DIGIT | Clear; start new expression |
| Any | OPERATOR | Append operator (if valid position) |
| justEvaluated=true | OPERATOR | Use lastResult as start of new expression |
| Any | DECIMAL | Append "." if current number has none |
| Any | EQUALS | Evaluate expression; show result or error |
| Any | CLEAR | Reset to initial state |
| Any | ALL_CLEAR | Reset to initial state |

## Validation Rules

### Expression Validation

- **No leading operators**: Expression cannot start with *, /
- **No consecutive operators**: "++" or "*/" are invalid
- **Single decimal per number**: "3.14.15" is invalid
- **Max 15 digits per number**: Prevent overflow

### Result Validation

- **Division by zero**: Display "Error"
- **Overflow (>15 digits)**: Display "Overflow"
- **Precision**: Round to 8 decimal places, trim trailing zeros

## Entities Summary

| Entity | Purpose | Persistence |
|--------|---------|-------------|
| CalculatorState | Runtime calculator state | Memory only |
| Token | Parsed expression element | Transient |
| Operator | Arithmetic operator | Constant |

## No Database Schema

This feature has no persistence requirements. All state is ephemeral and resets on page refresh.
