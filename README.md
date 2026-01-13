# Scientific Graphing Calculator

A modern scientific graphing calculator built with React, TypeScript, and Material-UI.

## Features

- **Scientific Calculator**: Basic arithmetic, trigonometric functions (sin, cos, tan), logarithms, exponents, factorials, and more
- **2D Function Graphing**: Plot mathematical functions with support for up to 5 simultaneous functions
- **Graph Interaction**: Pan, zoom, and hover to see coordinates
- **Integral Visualization**: Calculate definite integrals with visual shading
- **Summation (Σ)**: Calculate summations with sigma notation
- **Logarithmic Scale**: Toggle between linear and logarithmic scales on axes
- **History Panel**: View and reuse previous calculations
- **Dark Mode**: Modern dark theme UI

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Testing

```bash
# Run unit tests
npm test

# Run E2E tests
npx playwright test

# Run E2E tests with UI
npx playwright test --ui
```

### Build

```bash
npm run build
```

## Usage

### Scientific Calculator Mode

1. Enter mathematical expressions using the keypad or keyboard
2. Toggle between radians and degrees for trigonometric functions
3. Use the Σ button to calculate summations
4. Access history via the history icon

### Graphing Calculator Mode

1. Click "Graphing" in the mode toggle
2. Enter a function expression (e.g., `x^2`, `sin(x)`, `log(x)`)
3. Use zoom controls to adjust the view
4. Toggle axis scales between linear and logarithmic
5. Calculate integrals by selecting a function and entering bounds

## Tech Stack

- **React 18** with TypeScript (strict mode)
- **Vite** for build tooling
- **Material-UI (MUI)** for UI components
- **math.js** for expression parsing and evaluation
- **Vitest** for unit testing
- **Playwright** for E2E testing

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
