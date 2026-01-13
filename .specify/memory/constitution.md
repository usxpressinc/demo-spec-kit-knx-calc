<!--
Sync Impact Report
==================
Version change: N/A → 1.0.0 (initial ratification)
Modified principles: N/A (initial)
Added sections:
  - Core Principles (5 principles)
  - Technology Stack
  - Development Workflow
  - Governance
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ (compatible - no changes needed)
  - .specify/templates/spec-template.md ✅ (compatible - no changes needed)
  - .specify/templates/tasks-template.md ✅ (compatible - no changes needed)
Follow-up TODOs: None
-->

# Scientific Graphing Calculator Constitution

## Core Principles

### I. Test-Driven Development (NON-NEGOTIABLE)

All feature development MUST follow the TDD Red-Green-Refactor cycle:

1. **Red**: Write failing tests FIRST (unit tests with Vitest, E2E tests with Playwright)
2. **Green**: Implement minimum code to pass tests
3. **Refactor**: Clean up while keeping tests green

- No production code without a corresponding failing test
- Tests MUST be written and approved before implementation begins
- E2E tests with Playwright are REQUIRED for all user-facing features
- Unit tests with Vitest are REQUIRED for all business logic and utilities

### II. Security-First Dependencies

All npm packages MUST pass security validation:

- `npm audit` MUST report zero vulnerabilities before any merge
- No packages with known CVEs are permitted
- Dependencies MUST be pinned to specific versions in `package.json`
- Regular dependency audits MUST be performed (minimum weekly)
- Use `npm audit fix` proactively; escalate unfixable vulnerabilities immediately

### III. Component-Based Architecture

The application MUST use MUI (Material-UI) components exclusively:

- All UI components MUST be MUI components or custom components built on MUI primitives
- Dark mode MUST be the default and only theme (no light mode toggle required)
- Consistent theming via MUI's `ThemeProvider` is REQUIRED
- Custom styling MUST use MUI's `sx` prop or `styled()` API—no raw CSS files
- Accessibility (a11y) standards from MUI MUST be preserved

### IV. Scientific Calculator Domain

The calculator MUST support scientific graphing functionality:

- Basic arithmetic operations (add, subtract, multiply, divide)
- Scientific functions (trigonometric, logarithmic, exponential)
- Graphing capabilities for mathematical functions
- Expression parsing and evaluation with proper operator precedence
- Clear error handling for invalid expressions

### V. Simplicity & YAGNI

Start simple and avoid premature optimization:

- Implement only what is explicitly required
- No speculative features or "nice-to-haves" without explicit approval
- Prefer composition over inheritance
- Keep components small and focused (single responsibility)
- Avoid unnecessary abstractions—direct solutions preferred

## Technology Stack

**Framework**: React 18+ with Vite  
**Language**: TypeScript (strict mode enabled)  
**UI Library**: MUI (Material-UI) v5+  
**Theme**: Dark mode only  
**Unit Testing**: Vitest  
**E2E Testing**: Playwright  
**Package Manager**: npm  
**Build Tool**: Vite  

**Required Configuration**:

- TypeScript `strict: true` in `tsconfig.json`
- ESLint with recommended React and TypeScript rules
- Prettier for code formatting
- Playwright configured for Chromium, Firefox, and WebKit

## Development Workflow

### Quality Gates

All code MUST pass these gates before merge:

1. **Tests Pass**: All Vitest unit tests and Playwright E2E tests MUST pass
2. **Security Audit**: `npm audit` MUST report zero vulnerabilities
3. **Type Check**: `tsc --noEmit` MUST pass with no errors
4. **Lint**: ESLint MUST pass with no errors (warnings acceptable)
5. **Format**: Code MUST be Prettier-formatted

### Commit Standards

- Commits MUST be atomic and focused
- Commit messages MUST follow conventional commits format
- Each commit SHOULD leave the codebase in a working state

### Testing Requirements

- **Unit Tests**: All utility functions, hooks, and business logic
- **Component Tests**: All MUI component compositions
- **E2E Tests**: All user journeys and critical paths
- Test files MUST be co-located with source files or in dedicated `__tests__` directories

## Governance

This constitution supersedes all other development practices for this project.

**Amendment Process**:

1. Propose change with rationale
2. Document impact on existing code
3. Update version according to semver rules
4. Update all dependent artifacts

**Compliance**:

- All PRs MUST verify compliance with these principles
- Violations MUST be justified in writing and approved
- Constitution checks are REQUIRED before implementation begins

**Version**: 1.0.0 | **Ratified**: 2026-01-13 | **Last Amended**: 2026-01-13
