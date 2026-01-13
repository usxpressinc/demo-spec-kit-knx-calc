# Implementation Plan: Basic Calculator Setup

**Branch**: `001-basic-calculator` | **Date**: 2026-01-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-basic-calculator/spec.md`

## Summary

Create a basic calculator web application with four arithmetic operations (+, -, *, /), decimal support, and proper operator precedence. The calculator uses a standard button layout (7-8-9 top), displays results with up to 8 decimal places, and supports numbers up to 15 digits. Built with React + Vite, MUI components (dark mode only), following TDD with Vitest for unit tests and Playwright for E2E tests.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)  
**Primary Dependencies**: React 18+, Vite, MUI v5+, @emotion/react, @emotion/styled  
**Storage**: N/A (client-side only, no persistence)  
**Testing**: Vitest (unit), Playwright (E2E)  
**Target Platform**: Modern browsers (Chromium, Firefox, WebKit)  
**Project Type**: Single web application  
**Performance Goals**: Interactive within 2 seconds, calculations instant (<100ms)  
**Constraints**: No backend, no external APIs, dark mode only  
**Scale/Scope**: Single-page application, ~10 components, ~20 unit tests, ~10 E2E tests

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Test-Driven Development | ✅ PASS | Vitest + Playwright configured; TDD workflow in tasks |
| II. Security-First Dependencies | ✅ PASS | npm audit gate in CI; pinned versions |
| III. Component-Based Architecture | ✅ PASS | MUI components only; dark mode default; ThemeProvider |
| IV. Scientific Calculator Domain | ✅ PASS | Basic arithmetic now; scientific/graphing in future phase |
| V. Simplicity & YAGNI | ✅ PASS | No history, no memory, no parentheses, no scientific functions |

**Gate Result**: ✅ ALL GATES PASS - Proceed to Phase 0

## Project Structure

### Documentation (this feature)

```text
specs/001-basic-calculator/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A - no API)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Calculator.tsx       # Main calculator container
│   ├── Display.tsx          # Expression/result display
│   ├── Keypad.tsx           # Button grid container
│   └── Button.tsx           # Individual calculator button
├── hooks/
│   └── useCalculator.ts     # Calculator state and logic hook
├── utils/
│   └── evaluate.ts          # Expression parser and evaluator
├── theme/
│   └── darkTheme.ts         # MUI dark theme configuration
├── App.tsx                  # Root component with ThemeProvider
├── main.tsx                 # Vite entry point
└── vite-env.d.ts            # Vite type definitions

src/__tests__/
├── evaluate.test.ts         # Unit tests for expression evaluator
└── useCalculator.test.ts    # Unit tests for calculator hook

e2e/
└── calculator.spec.ts       # Playwright E2E tests

playwright.config.ts           # Playwright configuration (project root)
```

**Structure Decision**: Single web application structure. No backend needed (client-side only). Components follow MUI patterns with co-located tests. E2E tests in dedicated `e2e/` directory for Playwright.

## Complexity Tracking

> No violations - all constitution gates pass.
