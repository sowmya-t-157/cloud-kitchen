---

description: "Task list for Signup/Signin Integration & Validation"
---

# Tasks: Signup/Signin Integration & Validation

**Input**: Design documents from `/specs/002-signup-signin-validation/`

**Prerequisites**: `plan.md` (required), `spec.md` (required for user stories), `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Included because the project constitution requires tests for every feature and 80% coverage of branches, functions and statements.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- Mobile + web client workspace: `client/src/...`
- All paths below are relative to the repository root; `client/` is the Expo workspace
- `server/` is unchanged by this feature

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Declare approved dependencies and make the existing test tooling runnable

- [X] T001 Add approved runtime dependencies `expo-secure-store` and `expo-crypto` to `client/package.json` (approval required before editing)
- [X] T002 Add approved Jest/RNTL dev dependencies and `test`, `test:watch`, `test:coverage`, `typecheck` scripts to `client/package.json`
- [X] T003 [P] Add coverage collection paths and 80% thresholds to `client/jest.config.js`
- [X] T004 [P] Remove deprecated `@testing-library/jest-native` import from `client/jest.setup.ts`
- [X] T005 Install dependencies from `client/package.json` and verify `npm run typecheck` in `client/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, storage, password, validation and copy that every user story depends on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 [P] Define `Account`, `Session` and `SignInThrottleState` types in `client/src/types/auth.types.ts`
- [X] T007 [P] Implement native/Web platform storage adapter in `client/src/services/auth/storage.ts`
- [X] T008 [P] Implement salted verifier create/compare helpers in `client/src/services/auth/password.ts`
- [X] T009 [P] Add `validateName`, password-length rule, `normalizeEmail` and `normalizePhone` helpers in `client/src/utils/validation.ts`
- [X] T010 [P] Add duplicate, throttle, store-error and processing copy in `client/src/constants/authContent.ts`
- [X] T011 Implement account registry, uniqueness checks, session and throttle persistence in `client/src/services/auth/authService.ts` (depends on T006–T010)

**Checkpoint**: Foundation ready — user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Register a Valid Account (Priority: P1) 🎯 MVP

**Goal**: A new user registers with validated name, phone, email and password, and is routed to Sign In with an account that can be used immediately.

**Independent Test**: Submit a complete valid registration; confirm an account is created and the user is directed to Sign In. Invalid or duplicate submissions create nothing and show field-specific messages.

### Tests for User Story 1

- [X] T012 [P] [US1] Write validation tests for name/email/phone/password rules and normalization in `client/src/utils/validation.test.ts`
- [X] T013 [P] [US1] Write registry tests for create, duplicate email/phone and normalization in `client/src/services/auth/authService.test.ts`
- [X] T014 [P] [US1] Write SignUp screen tests for successful registration, duplicate errors and processing state in `client/src/screens/SignUp/SignUpScreen.test.tsx`

### Implementation for User Story 1

- [X] T015 [US1] Implement `signUp` (validate, normalize, reject duplicates, persist account) in `client/src/services/auth/authService.ts`
- [X] T016 [US1] Wire `SignUpScreen` submit to `signUp`, success routing to Sign In with email prefilled, and processing state in `client/src/screens/SignUp/SignUpScreen.tsx`
- [X] T017 [US1] Verify registration scenarios 1–3 from `specs/002-signup-signin-validation/quickstart.md` in `client/`

**Checkpoint**: Registration works end-to-end independently; MVP scope ends here

---

## Phase 4: User Story 2 - Sign In With Registered Credentials (Priority: P1)

**Goal**: A returning user signs in with the registered email and password and gains access; wrong credentials are rejected with one generic message.

**Independent Test**: Sign in with an account created in US1 and confirm access; then sign in with a wrong password and confirm access is denied without revealing which field failed.

### Tests for User Story 2

- [X] T018 [P] [US2] Write sign-in service tests for correct, incorrect and normalized credentials in `client/src/services/auth/authService.test.ts`
- [X] T019 [P] [US2] Write SignIn screen tests for valid sign-in, generic credential error and processing state in `client/src/screens/SignIn/SignInScreen.test.tsx`

### Implementation for User Story 2

- [X] T020 [US2] Implement `signIn` with verifier comparison and session creation in `client/src/services/auth/authService.ts`
- [X] T021 [US2] Wire `SignInScreen` submit to `signIn`, generic credential error and processing state in `client/src/screens/SignIn/SignInScreen.tsx`
- [X] T022 [US2] Verify sign-in scenarios 4–5 from `specs/002-signup-signin-validation/quickstart.md` in `client/`

**Checkpoint**: Registration and sign-in both work independently and together

---

## Phase 5: User Story 3 - Validation Feedback Across Both Forms (Priority: P2)

**Goal**: Both forms give specific, consistent feedback for required, malformed, mismatched, duplicate and over-length values, and clear a field's error when it is corrected.

**Independent Test**: Enter each invalid value on either screen and confirm the matching message appears and disappears when the value is fixed, with other entries preserved.

### Tests for User Story 3

- [X] T023 [P] [US3] Write edge-case validation tests for blanks, malformed email/phone, name limits and mismatched passwords in `client/src/utils/validation.test.ts`
- [X] T024 [P] [US3] Write SignIn field-error and clear-on-edit tests in `client/src/screens/SignIn/SignInScreen.test.tsx`
- [X] T025 [P] [US3] Write SignUp field-error and clear-on-edit tests in `client/src/screens/SignUp/SignUpScreen.test.tsx`

### Implementation for User Story 3

- [X] T026 [US3] Apply full shared validation, duplicate messages and clear-on-edit handling to all fields in `client/src/screens/SignUp/SignUpScreen.tsx`
- [X] T027 [US3] Apply full shared validation and clear-on-edit handling to all fields in `client/src/screens/SignIn/SignInScreen.tsx`
- [X] T028 [US3] Verify validation scenario 2 from `specs/002-signup-signin-validation/quickstart.md` on both screens in `client/`

**Checkpoint**: All validation rules and feedback are consistent across both forms

---

## Phase 6: User Story 4 - Maintain and End the Signed-In State (Priority: P3)

**Goal**: Signed-in users stay signed in after closing and reopening the app, can sign out, can move between auth screens with forms cleared, and are paused after 5 wrong passwords.

**Independent Test**: Sign in, close and reopen the app, confirm no sign-in prompt; sign out and confirm the auth entry point; switch forms and confirm cleared text; fail 5 times and confirm the pause.

### Tests for User Story 4

- [X] T029 [P] [US4] Write hook tests for session restore, sign-out, throttle pause and duplicate-submit guard in `client/src/hooks/useAuth.test.ts`
- [X] T030 [P] [US4] Write App tests for signed-in launch and sign-out routing in `client/App.test.tsx`

### Implementation for User Story 4

- [X] T031 [US4] Implement `useAuth` with restore, `signUp`, `signIn`, `signOut`, processing flag and persisted throttle in `client/src/hooks/useAuth.ts`
- [X] T032 [US4] Extend `useAuthFlow` with the authenticated view and screen switching in `client/src/hooks/useAuthFlow.ts`
- [X] T033 [US4] Wire session restore, authenticated state and sign-out action in `client/App.tsx`
- [X] T034 [US4] Clear entered text and errors on navigation away in `client/src/screens/SignIn/SignInScreen.tsx`
- [X] T035 [US4] Clear entered text and errors on navigation away in `client/src/screens/SignUp/SignUpScreen.tsx`
- [X] T036 [US4] Verify scenarios 6–9 from `specs/002-signup-signin-validation/quickstart.md` in `client/`

**Checkpoint**: All four user stories are independently usable

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final verification, security and consistency across all stories

- [X] T037 [P] Run `npm run typecheck` and `npm run test:coverage -- --watchAll=false` in `client/` and confirm 80% thresholds pass
- [X] T038 [P] Audit `client/src/constants/authContent.ts` and `client/src/services/auth/` to confirm no password values appear in messages or logs
- [X] T039 [P] Confirm colours and static copy are only sourced from `client/src/theme/` and `client/src/constants/authContent.ts`
- [ ] T040 Execute all scenarios in `specs/002-signup-signin-validation/quickstart.md` on Expo Web and Android from `client/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — approval for new dependencies must be obtained at T001/T002
- **Foundational (Phase 2)**: Depends on Setup; BLOCKS all user stories
- **User Stories (Phases 3–6)**: All depend on Foundational completion; ordered by priority but independently testable
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: No dependency on other stories; depends only on Foundational
- **User Story 2 (P1)**: Uses the registry created by US1 at runtime, but can be implemented and tested independently with a seeded account
- **User Story 3 (P2)**: Refines both screens; can proceed once T016 and T021 exist
- **User Story 4 (P3)**: Depends on the auth service from T011; can proceed once T011 exists

### Within Each User Story

- Tests are written first and must fail before implementation
- Types/helpers before services, services before screen wiring, wiring before manual quickstart validation

### Parallel Opportunities

- T003 and T004 can run in parallel
- T006–T010 can run in parallel (distinct files)
- T012–T014, T018–T019 and T023–T025 can run in parallel within their story phases
- T029 and T030 can run in parallel
- Different user stories can be worked on in parallel once Foundational is complete

---

## Parallel Example: User Story 1

```bash
Task: "Write validation tests in client/src/utils/validation.test.ts"
Task: "Write registry tests in client/src/services/auth/authService.test.ts"
Task: "Write SignUp screen tests in client/src/screens/SignUp/SignUpScreen.test.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "Write sign-in service tests in client/src/services/auth/authService.test.ts"
Task: "Write SignIn screen tests in client/src/screens/SignIn/SignInScreen.test.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "Write edge-case validation tests in client/src/utils/validation.test.ts"
Task: "Write SignIn field-error tests in client/src/screens/SignIn/SignInScreen.test.tsx"
Task: "Write SignUp field-error tests in client/src/screens/SignUp/SignUpScreen.test.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "Write hook tests in client/src/hooks/useAuth.test.ts"
Task: "Write App tests in client/App.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational)
2. Complete Phase 3 (User Story 1)
3. **STOP and VALIDATE**: run scenarios 1–3 from `quickstart.md`
4. Demo registration as the smallest working increment

### Incremental Delivery

1. Setup + Foundational → shared foundation ready
2. US1 → registration works → Demo (MVP)
3. US2 → sign-in works → Demo
4. US3 → validation feedback consistent → Demo
5. US4 → persistence, sign-out, throttle, form clearing → Demo
6. Polish → full quickstart pass on Web and Android

### Parallel Team Strategy

1. Team completes Setup + Foundational together
2. After Foundational: Developer A takes US1/US2, Developer B takes US3, Developer C takes US4
3. Each story is validated independently before integration

---

## Notes

- `[P]` tasks touch different files and have no dependencies on incomplete tasks
- `[Story]` labels map tasks to spec user stories for traceability
- Verify tests fail before implementing; commit after each logical group only when explicitly instructed
- Stop at each checkpoint to validate the story independently
- Avoid vague tasks, same-file conflicts and cross-story dependencies that break independence
