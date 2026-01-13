# Tasks: Basic Calculator Setup

**Input**: Design documents from `/specs/001-basic-calculator/`  
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, quickstart.md

**Tests**: TDD is REQUIRED per constitution. Tests are written FIRST, must FAIL before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create Vite project with React, TypeScript, MUI, and testing infrastructure

- [x] T001 Create Vite project with React-TS template at repository root
- [x] T002 Install core dependencies (@mui/material, @emotion/react, @emotion/styled) in package.json
- [x] T003 Install dev dependencies (vitest, @testing-library/react, @testing-library/jest-dom, jsdom, @playwright/test, eslint, prettier) in package.json
- [x] T004 Configure Vitest in vite.config.ts with jsdom environment and globals
- [x] T005 Create test setup file at src/test/setup.ts with @testing-library/jest-dom import
- [x] T006 Configure Playwright in playwright.config.ts for Chromium, Firefox, WebKit
- [x] T007 [P] Ensure TypeScript strict mode is enabled in tsconfig.json
- [x] T008 [P] Add npm scripts (dev, build, test, test:e2e, lint, typecheck, audit) to package.json
- [x] T009 Run npm audit to verify zero vulnerabilities
- [x] T010 Install Playwright browsers with npx playwright install

**Checkpoint**: Project scaffolding complete. `npm run dev` starts empty app, `npm run test` runs (no tests yet).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T011 Create MUI dark theme configuration in src/theme/darkTheme.ts
- [x] T012 Create App.tsx with ThemeProvider wrapping Calculator component placeholder (also covers FR-013: centered layout via flexbox)
- [x] T013 Update main.tsx to render App component
- [x] T014 Create type definitions for CalculatorState and CalculatorAction in src/types/calculator.ts
- [x] T015 [P] Create empty Calculator component shell in src/components/Calculator.tsx
- [x] T016 [P] Create empty Display component shell in src/components/Display.tsx
- [x] T017 [P] Create empty Keypad component shell in src/components/Keypad.tsx
- [x] T018 [P] Create empty Button component shell in src/components/Button.tsx
- [x] T019 [P] Create e2e directory structure with empty calculator.spec.ts in e2e/calculator.spec.ts

**Checkpoint**: Foundation ready. App renders dark-themed empty calculator shell. All component files exist.

---

## Phase 3: User Story 1 - Perform Basic Arithmetic (Priority: P1) 🎯 MVP

**Goal**: Users can perform addition, subtraction, multiplication, and division with correct results

**Independent Test**: Enter "5 + 3 =", verify display shows "8"

### Tests for User Story 1 (TDD - Write First, Must Fail)

- [x] T020 [P] [US1] Write unit tests for evaluate() function (add, subtract, multiply, divide, division by zero) in src/__tests__/evaluate.test.ts
- [x] T021 [P] [US1] Write unit tests for useCalculator hook (DIGIT, OPERATOR, EQUALS actions) in src/__tests__/useCalculator.test.ts
- [x] T022 [US1] Write E2E tests for basic arithmetic acceptance scenarios in e2e/calculator.spec.ts

### Implementation for User Story 1

- [x] T023 [US1] Implement evaluate() function with tokenizer and operator precedence in src/utils/evaluate.ts
- [x] T024 [US1] Implement useCalculator hook with useReducer for DIGIT, OPERATOR, EQUALS actions in src/hooks/useCalculator.ts
- [x] T025 [US1] Implement Button component with MUI Button and onClick handler in src/components/Button.tsx
- [x] T026 [US1] Implement Display component showing expression/result in src/components/Display.tsx
- [x] T027 [US1] Implement Keypad component with digit buttons (0-9) and operator buttons (+, -, *, /) in src/components/Keypad.tsx
- [x] T028 [US1] Implement Calculator component integrating Display, Keypad, and useCalculator in src/components/Calculator.tsx
- [x] T029 [US1] Add equals button to Keypad and wire to EQUALS action in src/components/Keypad.tsx
- [x] T030 [US1] Add division by zero error handling displaying "Error" in src/utils/evaluate.ts

**Checkpoint**: User Story 1 complete. All basic arithmetic works. E2E tests pass for +, -, *, /, and division by zero.

---

## Phase 4: User Story 2 - Clear and Reset (Priority: P2)

**Goal**: Users can clear current input or reset entire calculation

**Independent Test**: Enter "123", press C, verify display shows "0"

### Tests for User Story 2 (TDD - Write First, Must Fail)

- [x] T031 [P] [US2] Write unit tests for CLEAR and ALL_CLEAR actions in src/__tests__/useCalculator.test.ts
- [x] T032 [US2] Write E2E tests for clear/reset acceptance scenarios in e2e/calculator.spec.ts

### Implementation for User Story 2

- [x] T033 [US2] Add CLEAR action handler to useCalculator reducer in src/hooks/useCalculator.ts
- [x] T034 [US2] Add ALL_CLEAR action handler to useCalculator reducer in src/hooks/useCalculator.ts
- [x] T035 [US2] Add Clear (C) button to Keypad in src/components/Keypad.tsx
- [x] T036 [US2] Wire Clear button to dispatch CLEAR action in src/components/Calculator.tsx

**Checkpoint**: User Story 2 complete. Clear button resets display. E2E tests pass.

---

## Phase 5: User Story 3 - Decimal Number Support (Priority: P3)

**Goal**: Users can enter and calculate with decimal numbers

**Independent Test**: Enter "3.5 + 2.5 =", verify display shows "6"

### Tests for User Story 3 (TDD - Write First, Must Fail)

- [x] T037 [P] [US3] Write unit tests for DECIMAL action and duplicate decimal prevention in src/__tests__/useCalculator.test.ts
- [x] T038 [P] [US3] Write unit tests for evaluate() with decimal numbers and 8-decimal precision in src/__tests__/evaluate.test.ts
- [x] T039 [US3] Write E2E tests for decimal acceptance scenarios in e2e/calculator.spec.ts

### Implementation for User Story 3

- [x] T040 [US3] Add DECIMAL action handler to useCalculator reducer with duplicate prevention in src/hooks/useCalculator.ts
- [x] T041 [US3] Add decimal point button to Keypad in src/components/Keypad.tsx
- [x] T042 [US3] Update evaluate() to handle decimal numbers and limit to 8 decimal places in src/utils/evaluate.ts
- [x] T043 [US3] Add formatResult() helper to trim trailing zeros in src/utils/evaluate.ts

**Checkpoint**: User Story 3 complete. Decimal calculations work with proper precision. E2E tests pass.

---

## Phase 6: User Story 4 - Chained Operations (Priority: P4)

**Goal**: Users can chain multiple operations with correct operator precedence

**Independent Test**: Enter "2 + 3 * 4 =", verify display shows "14"

### Tests for User Story 4 (TDD - Write First, Must Fail)

- [x] T044 [P] [US4] Write unit tests for operator precedence in evaluate() in src/__tests__/evaluate.test.ts
- [x] T045 [P] [US4] Write unit tests for chained operations in useCalculator in src/__tests__/useCalculator.test.ts
- [x] T046 [US4] Write E2E tests for chained operation acceptance scenarios in e2e/calculator.spec.ts

### Implementation for User Story 4

- [x] T047 [US4] Ensure evaluate() correctly handles operator precedence (* / before + -) in src/utils/evaluate.ts
- [x] T048 [US4] Handle justEvaluated state for continuing calculations after equals in src/hooks/useCalculator.ts
- [x] T049 [US4] Add overflow detection (>15 digits) displaying "Overflow" in src/utils/evaluate.ts

**Checkpoint**: User Story 4 complete. Chained operations respect precedence. E2E tests pass.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements affecting all user stories

- [x] T050 [P] Add edge case handling for leading operators in src/hooks/useCalculator.ts
- [x] T051 [P] Add edge case handling for consecutive operators in src/hooks/useCalculator.ts
- [x] T052 [P] Add leading zero normalization (007 → 7) in src/hooks/useCalculator.ts
- [x] T053 Run full E2E test suite across Chromium, Firefox, WebKit
- [x] T054 Run npm audit and verify zero vulnerabilities
- [x] T055 Run npm run typecheck and fix any TypeScript errors
- [x] T056 Run npm run lint and fix any ESLint errors
- [x] T057 Verify quickstart.md instructions work end-to-end

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - User stories can proceed in priority order (P1 → P2 → P3 → P4)
  - Each story is independently testable after completion
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - No dependencies on other stories
- **User Story 2 (P2)**: Can start after US1 - Extends useCalculator with CLEAR actions
- **User Story 3 (P3)**: Can start after US1 - Extends evaluate() with decimal handling
- **User Story 4 (P4)**: Can start after US1 - Extends evaluate() with precedence (may already work)

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Implementation order: utils → hooks → components
- Story complete when all E2E tests pass

### Parallel Opportunities

**Phase 1 (Setup)**:
```
T007 [P] + T008 [P] can run in parallel
```

**Phase 2 (Foundational)**:
```
T015 [P] + T016 [P] + T017 [P] + T018 [P] + T019 [P] can run in parallel
```

**Phase 3 (US1 Tests)**:
```
T020 [P] + T021 [P] can run in parallel
```

**Phase 4 (US2 Tests)**:
```
T031 [P] can run while T032 is written
```

**Phase 5 (US3 Tests)**:
```
T037 [P] + T038 [P] can run in parallel
```

**Phase 6 (US4 Tests)**:
```
T044 [P] + T045 [P] can run in parallel
```

**Phase 7 (Polish)**:
```
T050 [P] + T051 [P] + T052 [P] can run in parallel
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test basic arithmetic independently
5. Deploy/demo if ready - calculator performs +, -, *, /

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Basic arithmetic works (MVP!)
3. Add User Story 2 → Test independently → Clear/reset works
4. Add User Story 3 → Test independently → Decimals work
5. Add User Story 4 → Test independently → Chained operations work
6. Each story adds value without breaking previous stories

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- TDD is mandatory: Write tests → Verify they fail → Implement → Verify they pass
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Run `npm audit` after any dependency changes
