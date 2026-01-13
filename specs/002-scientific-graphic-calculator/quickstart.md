# Quickstart: Scientific & Graphic Calculator

**Feature**: 002-scientific-graphic-calculator  
**Date**: 2026-01-13

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- Git configured

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Verify Security

```bash
npm audit
```

Must report **zero vulnerabilities** before proceeding.

### 3. Start Development Server

```bash
npm run dev
```

Application runs at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── common/           # ModeToggle, Display, HistoryPanel, ErrorBoundary
│   ├── scientific/       # ScientificKeypad, FunctionButtons
│   └── graphing/         # GraphCanvas, FunctionInput, FunctionList, GraphControls, IntegralPanel
├── hooks/                # useCalculator, useGraph, useIntegral, useSummation
├── services/             # ExpressionParser, GraphRenderer, IntegralCalculator, SummationCalculator
├── types/                # TypeScript type definitions
├── theme/                # MUI dark theme configuration
├── utils/                # Math helpers, validation utilities
├── App.tsx               # Main application component
└── main.tsx              # Entry point
```

## Development Workflow

### TDD Cycle (Required)

1. **Write failing test first** (Vitest for unit, Playwright for E2E)
2. **Implement minimum code** to pass the test
3. **Refactor** while keeping tests green

### Running Tests

```bash
# Unit tests (Vitest)
npm run test

# Unit tests in watch mode
npm run test:watch

# E2E tests (Playwright)
npm run test:e2e

# All tests
npm run test:all
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

### Format Code

```bash
npm run format
```

## Key Dependencies

| Package | Purpose |
|---------|---------|
| react | UI framework |
| @mui/material | Component library (dark theme) |
| mathjs | Expression parsing and evaluation |
| vitest | Unit testing |
| playwright | E2E testing |

## Feature Implementation Order

Based on priority from spec:

### P1 (Must Have First)
1. Scientific calculator mode with basic operations
2. Trigonometric functions (sin, cos, tan) with radians/degrees toggle
3. Logarithmic functions (log, ln)
4. Exponentiation and factorial
5. Mode switching between Scientific and Graphing

### P2 (Core Graphing)
6. 2D function graphing (single function)
7. Multiple functions (up to 5) with distinct colors
8. Pan and zoom controls
9. Point tracing

### P3 (Advanced Features)
10. Integral visualization and calculation
11. Summation (sigma notation)
12. Logarithmic scale options

## Configuration Files

### TypeScript (`tsconfig.json`)
- `strict: true` required
- Path aliases configured for clean imports

### Vite (`vite.config.ts`)
- React plugin configured
- Vitest integration

### Playwright (`playwright.config.ts`)
- Chromium, Firefox, WebKit browsers
- Base URL: `http://localhost:5173`

## Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run E2E tests |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run typecheck` | TypeScript type check |
| `npm audit` | Security audit |

## Environment Variables

None required for this feature (frontend-only, no external APIs).

## Troubleshooting

### Canvas not rendering
- Check browser console for errors
- Verify canvas ref is properly attached
- Ensure component is mounted before drawing

### math.js evaluation errors
- Verify expression syntax
- Check angle unit configuration
- Handle undefined/NaN results gracefully

### Touch gestures not working
- Test on actual device or browser dev tools device mode
- Verify touch event handlers are attached
- Check for pointer-events CSS conflicts

## Resources

- [math.js Documentation](https://mathjs.org/docs/)
- [MUI Components](https://mui.com/components/)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
