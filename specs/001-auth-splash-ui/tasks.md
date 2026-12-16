# Tasks: Auth & Splash Screens UI

**Input**: Design documents from `/specs/001-auth-splash-ui/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included (constitution requires tests for new features/important flows). No test runner is currently configured in `client/`; setup is included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create project structure and centralized token/content sources

- [x] T001 Create client source structure per plan in `client/src/screens/`, `client/src/components/`, `client/src/hooks/`, `client/src/constants/`, `client/src/theme/`, `client/src/types/`, `client/src/utils/`
- [x] T002 [P] Define yellow brand color tokens in `client/src/theme/colors.json` (single source of truth, no hardcoded colors elsewhere)
- [x] T003 [P] Define base typography and spacing tokens in `client/src/theme/typography.json` and `client/src/theme/spacing.json` (Poppins as primary font family)
- [x] T004 [P] Create centralized auth copy/messages in `client/src/constants/authContent.ts`
- [x] T005 [P] Create auth UI types in `client/src/types/auth.types.ts` (AuthScreen, form state, error state)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared UI foundation that MUST be complete before user story screens

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Create typed theme exports in `client/src/theme/index.ts` importing `client/src/theme/colors.json`, `typography.json`, and `spacing.json`
- [x] T007 [P] Implement form validation utilities in `client/src/utils/validation.ts` (required, email format, phone format, password match) per `specs/001-auth-splash-ui/data-model.md`
- [x] T008 [P] Build reusable PrimaryButton component in `client/src/components/PrimaryButton/PrimaryButton.tsx`, `client/src/components/PrimaryButton/PrimaryButton.styles.ts`, and `client/src/components/PrimaryButton/index.ts`
- [x] T009 [P] Build reusable FormField component in `client/src/components/FormField/FormField.tsx`, `client/src/components/FormField/FormField.styles.ts`, and `client/src/components/FormField/index.ts` (label, input, error, password visibility toggle)
- [x] T010 [P] Build reusable AuthLayout component in `client/src/components/AuthLayout/AuthLayout.tsx`, `client/src/components/AuthLayout/AuthLayout.styles.ts`, and `client/src/components/AuthLayout/index.ts` (responsive scroll/safe container)
- [x] T011 Implement auth flow hook in `client/src/hooks/useAuthFlow.ts` for local `splash | signIn | signUp` navigation state
- [x] T012 Wire app entry to auth flow in `client/App.tsx` (render current screen from `useAuthFlow`, no backend integration)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - First Launch Splash (Priority: P1) 🎯 MVP

**Goal**: Show branded splash screen with yellow theme and clear paths to Sign In / Sign Up

**Independent Test**: Launch app and confirm splash renders brand identity and both CTAs navigate to Sign In / Sign Up with no overlap (quickstart Scenario 1)

### Implementation for User Story 1

- [x] T013 [P] [US1] Create Splash screen styles in `client/src/screens/Splash/SplashScreen.styles.ts` using theme tokens only
- [x] T014 [US1] Implement Splash screen in `client/src/screens/Splash/SplashScreen.tsx` and export via `client/src/screens/Splash/index.ts` (brand, tagline, Sign In/Sign Up actions)
- [x] T015 [US1] Connect Splash as initial route in `client/App.tsx` and verify navigation actions use `useAuthFlow`

**Checkpoint**: User Story 1 is fully functional and testable independently

---

## Phase 4: User Story 2 - Sign In (Priority: P1)

**Goal**: Provide sign-in UI with email/password fields, inline validation, and navigation to Sign Up

**Independent Test**: Open Sign In, verify fields/actions render, empty/invalid submissions show inline errors, "Sign Up" navigates (quickstart Scenario 2)

### Implementation for User Story 2

- [x] T016 [P] [US2] Create Sign In screen styles in `client/src/screens/SignIn/SignInScreen.styles.ts` using theme tokens only
- [x] T017 [US2] Implement Sign In screen in `client/src/screens/SignIn/SignInScreen.tsx` and export via `client/src/screens/SignIn/index.ts` (email/password, visibility toggle, inline validation, Sign Up link; no auth integration)
- [x] T018 [US2] Wire Sign In screen into `client/App.tsx` navigation state and transitions

**Checkpoint**: User Stories 1 and 2 both work independently

---

## Phase 5: User Story 3 - Sign Up (Priority: P2)

**Goal**: Provide sign-up UI with name/phone/email/password/confirm fields, inline validation, and navigation to Sign In

**Independent Test**: Open Sign Up, verify all fields/actions render, empty/invalid phone/email/mismatch show inline errors, "Sign In" navigates (quickstart Scenario 3)

### Implementation for User Story 3

- [x] T019 [P] [US3] Create Sign Up screen styles in `client/src/screens/SignUp/SignUpScreen.styles.ts` using theme tokens only
- [x] T020 [US3] Implement Sign Up screen in `client/src/screens/SignUp/SignUpScreen.tsx` and export via `client/src/screens/SignUp/index.ts` (name, phone, email, password, confirm password, visibility toggles, inline validation, Sign In link; no auth integration)
- [x] T021 [US3] Wire Sign Up screen into `client/App.tsx` navigation state and transitions

**Checkpoint**: All user stories are independently functional

---

## Phase 6: Tests & Verification (Required by Constitution)

**Purpose**: Satisfy Principle VIII (tests for important logic/flows) and quality gates

- [ ] T022 Configure client test tooling in `client/package.json`, `client/jest.config.js`, and `client/jest.setup.ts` for Jest + React Native Testing Library (request dependency approval before adding any new package)
- [x] T023 [P] Add validation unit tests in `client/src/utils/validation.test.ts` (required, email, phone, password match)
- [x] T024 [P] [US1] Add Splash screen render/navigation test in `client/src/screens/Splash/SplashScreen.test.tsx`
- [x] T025 [P] [US2] Add Sign In screen UI/validation tests in `client/src/screens/SignIn/SignInScreen.test.tsx`
- [x] T026 [P] [US3] Add Sign Up screen UI/validation tests in `client/src/screens/SignUp/SignUpScreen.test.tsx`

**Checkpoint**: Validation logic and key screen flows are covered by automated tests

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Confirm spec/constitution compliance across all stories

- [x] T027 [P] Audit `client/src/` for hardcoded colors/duplicated strings and replace with `client/src/theme/colors.json` and `client/src/constants/authContent.ts` references
- [x] T028 [P] Verify responsive layout on small/large mobile and web widths; adjust styles in `client/src/screens/*/*.styles.ts` and `client/src/components/*/*.styles.ts` to prevent overlap/clipping
- [ ] T029 Run manual validation in `specs/001-auth-splash-ui/quickstart.md` and confirm all scenarios pass
- [x] T030 Run available client quality commands in `client/` (typecheck/tests/lint) and fix issues; record any missing script in follow-up note

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion - MVP
- **User Story 2 (Phase 4)**: Depends on Foundational completion; integrates with shared nav but independently testable
- **User Story 3 (Phase 5)**: Depends on Foundational completion; integrates with shared nav but independently testable
- **Tests & Verification (Phase 6)**: Depends on corresponding implementation (T023 after T007; T024 after T014; T025 after T017; T026 after T020)
- **Polish (Phase 7)**: Depends on all desired user stories and tests

### User Story Dependencies

- **US1 (P1)**: Starts after Phase 2 - no dependency on other stories
- **US2 (P1)**: Starts after Phase 2 - no dependency on US3; shares layout/field/button components
- **US3 (P2)**: Starts after Phase 2 - no dependency on US2; shares layout/field/button/validation

### Within Each User Story

- Styles and screen implementation before App.tsx wiring
- Screen implementation before that story's tests
- Story checkpoint before moving to next priority

### Parallel Opportunities

- T002, T003, T004, T005 can run in parallel
- T007, T008, T009, T010 can run in parallel (different files)
- After Phase 2, US1/US2/US3 screen work can proceed in parallel by file (App.tsx wiring tasks T015/T018/T021 remain sequential)
- T023, T024, T025, T026 can run in parallel after their target implementations exist
- T027 and T028 can run in parallel

---

## Parallel Example: User Story 2

```bash
Task: "T016 [US2] Create Sign In screen styles in client/src/screens/SignIn/SignInScreen.styles.ts"
# then
Task: "T017 [US2] Implement Sign In screen in client/src/screens/SignIn/SignInScreen.tsx"
Task: "T025 [US2] Add Sign In screen UI/validation tests in client/src/screens/SignIn/SignInScreen.test.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "T019 [US3] Create Sign Up screen styles in client/src/screens/SignUp/SignUpScreen.styles.ts"
# then
Task: "T020 [US3] Implement Sign Up screen in client/src/screens/SignUp/SignUpScreen.tsx"
Task: "T026 [US3] Add Sign Up screen UI/validation tests in client/src/screens/SignUp/SignUpScreen.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Confirm quickstart Scenario 1
5. Demo/review splash UI

### Incremental Delivery

1. Setup + Foundational → foundation ready
2. Add US1 (Splash) → validate independently (MVP)
3. Add US2 (Sign In) → validate independently
4. Add US3 (Sign Up) → validate independently
5. Add tests/polish → run quickstart and quality commands

### Parallel Team Strategy

1. Team completes Setup + Foundational together
2. After Phase 2:
   - Developer A: US1
   - Developer B: US2
   - Developer C: US3
3. Rejoin for App.tsx wiring conflicts, tests, and polish

---

## Notes

- [P] tasks = different files, no dependencies
- [US#] label maps task to spec user story
- UI-only: no API calls, no Firebase, no auth integration
- All colors must come from `client/src/theme/colors.json`; all copy from `client/src/constants/authContent.ts`
- Request approval before adding any new dependency (including test/font packages)
