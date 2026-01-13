# Quickstart: Basic Calculator Setup

**Feature**: 001-basic-calculator  
**Date**: 2026-01-13

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed

## Setup

### 1. Create Vite Project

```bash
npm create vite@latest calculator-app -- --template react-ts
cd calculator-app
```

### 2. Install Dependencies

```bash
# Core dependencies
npm install @mui/material @emotion/react @emotion/styled

# Dev dependencies
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
npm install -D @playwright/test
npm install -D eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser
npm install -D prettier eslint-config-prettier
```

### 3. Configure Vitest

Add to `vite.config.ts`:

```typescript
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
```

Create `src/test/setup.ts`:

```typescript
import '@testing-library/jest-dom';
```

### 4. Configure Playwright

```bash
npx playwright install
```

Create `playwright.config.ts`:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
```

### 5. Configure TypeScript Strict Mode

Ensure `tsconfig.json` has:

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

### 6. Add npm Scripts

Add to `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "lint": "eslint src --ext ts,tsx",
    "format": "prettier --write src",
    "typecheck": "tsc --noEmit",
    "audit": "npm audit"
  }
}
```

## Development Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (http://localhost:5173) |
| `npm run test` | Run Vitest unit tests in watch mode |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type check |
| `npm run audit` | Check for npm vulnerabilities |

## Quality Gates (Pre-Merge Checklist)

```bash
# All must pass before merge
npm run typecheck    # TypeScript strict check
npm run lint         # ESLint check
npm run test         # Unit tests
npm run test:e2e     # E2E tests
npm run audit        # Security audit (must be 0 vulnerabilities)
```

## Project Structure After Setup

```
calculator-app/
├── src/
│   ├── components/
│   │   ├── Calculator.tsx
│   │   ├── Display.tsx
│   │   ├── Keypad.tsx
│   │   └── Button.tsx
│   ├── hooks/
│   │   └── useCalculator.ts
│   ├── utils/
│   │   └── evaluate.ts
│   ├── theme/
│   │   └── darkTheme.ts
│   ├── __tests__/
│   │   ├── evaluate.test.ts
│   │   └── useCalculator.test.ts
│   ├── test/
│   │   └── setup.ts
│   ├── App.tsx
│   └── main.tsx
├── e2e/
│   └── calculator.spec.ts
├── playwright.config.ts
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Verification

After setup, verify everything works:

```bash
npm run dev          # Should open calculator at localhost:5173
npm run test         # Should find and run test files
npm run test:e2e     # Should run Playwright tests
npm run audit        # Should report 0 vulnerabilities
```
