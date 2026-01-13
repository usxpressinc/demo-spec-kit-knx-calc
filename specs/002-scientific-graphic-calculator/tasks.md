# Tasks: Scientific & Graphic Calculator

**Input**: Design documents from `/specs/002-scientific-graphic-calculator/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: TDD is REQUIRED per constitution (Principle I). All tests must be written and FAIL before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Based on plan.md structure:
- Source: `src/` at repository root
- Tests: `tests/e2e/` (Playwright), `tests/unit/` (Vitest)
- Components: `src/components/{common,scientific,graphing}/`
- Hooks: `src/hooks/`
- Services: `src/services/`
- Types: `src/types/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure per implementation plan in src/
- [x] T002 Initialize Vite + React + TypeScript project with dependencies (MUI, math.js)
- [x] T003 [P] Configure TypeScript strict mode in tsconfig.json
- [x] T004 [P] Configure ESLint with React and TypeScript rules in .eslintrc.cjs
- [x] T005 [P] Configure Prettier for code formatting in .prettierrc
- [x] T006 [P] Configure Vitest for unit testing in vite.config.ts
- [x] T007 [P] Configure Playwright for E2E testing in playwright.config.ts
- [x] T008 Run npm audit and verify zero vulnerabilities
- [x] T009 Create MUI dark theme configuration in src/theme/theme.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T010 Create TypeScript type definitions in src/types/index.ts (CalculatorMode, AngleUnit, Expression, CalculationResult, HistoryEntry)
- [x] T011 [P] Create graphing type definitions in src/types/graph.ts (GraphFunction, GraphViewport, GraphScale, TracePoint, IntegralConfig, IntegralResult, SummationConfig, SummationResult)
- [x] T012 [P] Create CalculatorState interface in src/types/state.ts
- [x] T013 [P] Write unit tests for ExpressionParser in tests/unit/services/expressionParser.test.ts
- [x] T014 Implement ExpressionParser service with math.js in src/services/expressionParser.ts
- [x] T015 [P] Write unit test for ErrorBoundary in tests/unit/components/ErrorBoundary.test.tsx
- [x] T016 Create ErrorBoundary component in src/components/common/ErrorBoundary.tsx
- [x] T017 [P] Write E2E test for app loading in tests/e2e/app.spec.ts
- [x] T018 Create App shell with MUI ThemeProvider in src/App.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Scientific Calculator Mode (Priority: P1) 🎯 MVP

**Goal**: Users can perform scientific calculations (trig, log, exp, factorial) with radians/degrees toggle

**Independent Test**: Perform sin(π/2), log(100), 2^8, 5! and verify correct results

### Tests for User Story 1

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T019 [P] [US1] E2E test for scientific calculator in tests/e2e/scientific-calculator.spec.ts
- [x] T020 [P] [US1] Unit test for useCalculator hook in tests/unit/hooks/useCalculator.test.ts
- [x] T021 [P] [US1] Unit test for Display component in tests/unit/components/Display.test.tsx
- [x] T022 [P] [US1] Unit test for ScientificKeypad component in tests/unit/components/ScientificKeypad.test.tsx

### Implementation for User Story 1

- [x] T023 [US1] Implement useCalculator hook in src/hooks/useCalculator.ts
- [x] T024 [P] [US1] Create Display component in src/components/common/Display.tsx
- [x] T025 [P] [US1] Create ScientificKeypad component in src/components/scientific/ScientificKeypad.tsx
- [x] T026 [P] [US1] Create FunctionButtons component in src/components/scientific/FunctionButtons.tsx
- [x] T027 [US1] Create ScientificCalculator container in src/components/scientific/ScientificCalculator.tsx
- [x] T028 [US1] Add keyboard input handling to ScientificCalculator
- [x] T029 [US1] Implement angle unit toggle (RAD/DEG) in Display component
- [x] T030 [US1] Add error handling for invalid expressions

**Checkpoint**: Scientific calculator fully functional and testable independently

---

## Phase 4: User Story 2 - Mode Switching (Priority: P1)

**Goal**: Users can switch between scientific and graphing modes seamlessly

**Independent Test**: Toggle between modes multiple times and verify correct UI loads

### Tests for User Story 2

- [x] T031 [P] [US2] E2E test for mode switching in tests/e2e/mode-switching.spec.ts
- [x] T032 [P] [US2] Unit test for ModeToggle component in tests/unit/components/ModeToggle.test.tsx

### Implementation for User Story 2

- [x] T033 [US2] Create ModeToggle component in src/components/common/ModeToggle.tsx
- [x] T034 [US2] Create GraphingCalculator placeholder in src/components/graphing/GraphingCalculator.tsx
- [x] T035 [US2] Implement mode state management in App.tsx
- [x] T036 [US2] Add visual mode indicator
- [x] T037 [US2] Ensure mode switch is instant (<0.5s) shared state (angleUnit, history)

**Checkpoint**: Both modes accessible, switching works smoothly

---

## Phase 5: User Story 3 - 2D Function Graphing (Priority: P2)

**Goal**: Users can enter functions and see them rendered as 2D graphs

**Independent Test**: Enter y=x^2, y=sin(x), y=log(x) and verify correct graph rendering

### Tests for User Story 3

- [x] T038 [P] [US3] E2E test for function graphing in tests/e2e/graphing.spec.ts
- [x] T039 [P] [US3] Unit test for useGraph hook in tests/unit/hooks/useGraph.test.ts
- [x] T040 [P] [US3] Unit test for GraphRenderer service in tests/unit/services/graphRenderer.test.ts
- [x] T041 [P] [US3] Unit test for FunctionInput component in tests/unit/components/FunctionInput.test.tsx

### Implementation for User Story 3

- [x] T042 [US3] Implement GraphRenderer service in src/services/graphRenderer.ts
- [x] T043 [US3] Implement useGraph hook in src/hooks/useGraph.ts
- [x] T044 [P] [US3] Create GraphCanvas component in src/components/graphing/GraphCanvas.tsx
- [x] T045 [P] [US3] Create FunctionInput component in src/components/graphing/FunctionInput.tsx
- [x] T046 [P] [US3] Create FunctionList component in src/components/graphing/FunctionList.tsx
- [x] T047 [US3] Integrate GraphCanvas with useGraph hook
- [x] T048 [US3] Implement real-time graph updates on expression change
- [x] T049 [US3] Add axis labels, gridlines, and scale indicators to canvas
- [x] T050 [US3] Support up to 5 functions with distinct colors

**Checkpoint**: Basic graphing works with multiple functions

---

## Phase 6: User Story 4 - Graph Interaction and Navigation (Priority: P2)

**Goal**: Users can pan, zoom, and trace points on graphed functions

**Independent Test**: Graph a function, zoom in/out, pan, and trace to read coordinates

### Tests for User Story 4

- [x] T051 [P] [US4] E2E test for graph interaction in tests/e2e/graph-interaction.spec.ts
- [x] T052 [P] [US4] Unit test for GraphControls component in tests/unit/components/GraphControls.test.tsx
- [x] T053 [P] [US4] Unit test for CoordinateDisplay component in tests/unit/components/CoordinateDisplay.test.tsx

### Implementation for User Story 4

- [x] T054 [US4] Add pan gesture handling to GraphCanvas (mouse drag, touch drag)
- [x] T055 [US4] Add zoom handling to GraphCanvas (scroll wheel, pinch gesture)
- [x] T056 [P] [US4] Create GraphControls component in src/components/graphing/GraphControls.tsx
- [x] T057 [P] [US4] Create CoordinateDisplay component in src/components/graphing/CoordinateDisplay.tsx
- [x] T058 [US4] Implement point tracing on click/tap
- [x] T059 [US4] Add touch gesture support for mobile devices
- [x] T060 [US4] Implement viewport reset functionality

**Checkpoint**: Full graph interaction works on desktop and mobile

---

## Phase 7: User Story 5 - Integral Visualization (Priority: P3)

**Goal**: Users can calculate and visualize definite integrals with shaded area

**Independent Test**: Graph y=x^2, set bounds [0,2], verify shaded area and result ≈ 2.67

### Tests for User Story 5

- [x] T061 [P] [US5] E2E test for integral visualization in tests/e2e/integral.spec.ts
- [x] T062 [P] [US5] Unit test for IntegralCalculator service in tests/unit/services/integralCalculator.test.ts
- [x] T063 [P] [US5] Unit test for IntegralPanel component in tests/unit/components/IntegralPanel.test.tsx

### Implementation for User Story 5

- [x] T065 [US5] Implement IntegralCalculator service (Simpson's rule) in src/services/integralCalculator.ts
- [x] T066 [US5] Implement useIntegral hook in src/hooks/useIntegral.ts
- [x] T067 [P] [US5] Create IntegralPanel component in src/components/graphing/IntegralPanel.tsx
- [x] T068 [US5] Add integral bounds input UI (lower/upper bound fields)
- [x] T069 [US5] Implement shaded area rendering in GraphRenderer
- [x] T070 [US5] Display calculated integral value with proper formatting
- [x] T071 [US5] Add integral clear/reset functionality
- [x] T072 [US5] Handle edge cases (discontinuities, infinite bounds) calculation works

**Checkpoint**: Integral visualization and calculation works

---

## Phase 8: User Story 6 - Summation (Sigma Notation) (Priority: P3)

**Goal**: Users can calculate summations with sigma notation

**Independent Test**: Calculate Σ(i, i=1 to 10) and verify result = 55

### Tests for User Story 6

- [x] T073 [P] [US6] E2E test for summation in tests/e2e/summation.spec.ts
- [x] T074 [P] [US6] Unit test for SummationCalculator service in tests/unit/services/summationCalculator.test.ts
- [x] T075 [P] [US6] Unit test for useSummation hook in tests/unit/hooks/useSummation.test.ts
- [x] T076 [P] [US6] Unit test for SummationDialog component in tests/unit/components/SummationDialog.test.tsx

### Implementation for User Story 6

- [x] T077 [US6] Implement SummationCalculator service in src/services/summationCalculator.ts
- [x] T078 [US6] Implement useSummation hook in src/hooks/useSummation.ts
- [x] T079 [US6] Create SummationDialog component in src/components/common/SummationDialog.tsx
- [x] T080 [US6] Add summation button to ScientificKeypad
- [x] T081 [US6] Handle large summations with iteration limit and warning

**Checkpoint**: Summation calculation works from both modes

---

## Phase 9: User Story 7 - Logarithmic Scale Graphing (Priority: P3)

**Goal**: Users can graph with logarithmic scales on axes

**Independent Test**: Graph y=10^x with log y-axis, verify it appears as straight line

### Tests for User Story 7

- [x] T082 [P] [US7] E2E test for logarithmic scale in tests/e2e/log-scale.spec.ts
- [x] T083 [P] [US7] Unit test for logarithmic rendering in tests/unit/services/graphRenderer.test.ts

### Implementation for User Story 7

- [x] T084 [US7] Add logarithmic scale support to GraphRenderer
- [x] T085 [US7] Add scale toggle controls to GraphControls component
- [x] T086 [US7] Update axis labels for logarithmic scale
- [x] T087 [US7] Handle invalid values (negative/zero) for log scale

**Checkpoint**: Logarithmic graphing works on both axes

---

## Phase 10: User Story 8 - History Panel (Cross-cutting)

**Goal**: Users can view and reuse calculation history

**Independent Test**: Perform calculations, open history, select entry to reuse

### Tests for User Story 8

- [x] T088 [P] [US8] E2E test for history panel in tests/e2e/history.spec.ts
- [x] T089 [P] [US8] Unit test for HistoryPanel component in tests/unit/components/HistoryPanel.test.tsx

### Implementation for User Story 8

- [x] T090 [US8] Create HistoryPanel component in src/components/common/HistoryPanel.tsx
- [x] T091 [US8] Add history toggle button to App header
- [x] T092 [US8] Implement entry selection to reuse expression
- [x] T093 [US8] Add clear history functionality

**Checkpoint**: History panel works in both modes

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T094 [P] Responsive layout adjustments for mobile in src/App.tsx
- [x] T095 [P] Add loading states and skeleton UI
- [x] T096 [P] Accessibility improvements (ARIA labels, keyboard navigation)
- [x] T097 [P] Performance optimization for graph rendering
- [x] T098 Run full E2E test suite and fix any failures
- [x] T099 Run npm audit and verify zero vulnerabilities
- [x] T100 Update README.md with usage instructions
- [x] T101 Validate against quickstart.md scenarios

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-10)**: All depend on Foundational phase completion
  - US1 + US2 (P1): Should complete first as MVP
  - US3 + US4 (P2): Core graphing, can proceed after P1
  - US5 + US6 + US7 (P3): Advanced features, can proceed after P2
  - US8: Can proceed after US1
- **Polish (Phase 11)**: Depends on all desired user stories being complete

### User Story Dependencies

| Story | Priority | Depends On | Can Parallel With |
|-------|----------|------------|-------------------|
| US1 - Scientific Calculator | P1 | Foundational | US2 |
| US2 - Mode Switching | P1 | Foundational | US1 |
| US3 - 2D Graphing | P2 | US2 (needs graphing mode) | US4 |
| US4 - Graph Interaction | P2 | US3 (needs graph canvas) | - |
| US5 - Integrals | P3 | US3 | US6, US7 |
| US6 - Summation | P3 | US1 | US5, US7 |
| US7 - Log Scale | P3 | US3 | US5, US6 |
| US8 - History | - | US1 | Any |

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Services before hooks
- Hooks before components
- Components before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel
- Tests for a user story marked [P] can run in parallel
- Components within a story marked [P] can run in parallel

---

## Parallel Example: User Story 3

```bash
# Launch all tests for User Story 3 together:
Task: T038 "E2E test for function graphing"
Task: T039 "Unit test for useGraph hook"
Task: T040 "Unit test for GraphRenderer service"
Task: T041 "Unit test for FunctionInput component"

# After tests fail, launch parallel components:
Task: T044 "Create GraphCanvas component"
Task: T045 "Create FunctionInput component"
Task: T046 "Create FunctionList component"
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Scientific Calculator)
4. Complete Phase 4: User Story 2 (Mode Switching)
5. **STOP and VALIDATE**: Test both stories independently
6. Deploy/demo if ready - users have a working scientific calculator with mode toggle

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. US1 + US2 → **MVP: Scientific calculator with mode switching**
3. US3 + US4 → **Graphing MVP: Basic graphing with interaction**
4. US5 + US6 + US7 → **Full Feature: Advanced math features**
5. US8 + Polish → **Production Ready**

---

## Task Summary

| Phase | Story | Task Count |
|-------|-------|------------|
| Phase 1: Setup | - | 9 |
| Phase 2: Foundational | - | 9 |
| Phase 3: US1 Scientific | US1 | 12 |
| Phase 4: US2 Mode Switch | US2 | 7 |
| Phase 5: US3 Graphing | US3 | 13 |
| Phase 6: US4 Interaction | US4 | 10 |
| Phase 7: US5 Integrals | US5 | 11 |
| Phase 8: US6 Summation | US6 | 9 |
| Phase 9: US7 Log Scale | US7 | 6 |
| Phase 10: US8 History | US8 | 6 |
| Phase 11: Polish | - | 8 |
| **Total** | | **100** |

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- TDD required: Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Run `npm audit` before and after adding dependencies
