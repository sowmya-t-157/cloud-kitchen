# Implementation Plan: Signup/Signin Integration & Validation

**Branch**: `002-signup-signin-validation` | **Date**: 2026-12-16 | **Spec**: `specs/002-signup-signin-validation/spec.md`

**Input**: Feature specification from `/specs/002-signup-signin-validation/spec.md`

## Summary

Connect the existing UI-only Splash, Sign In and Sign Up screens into one working client-side authentication flow: a user registers with a validated name, mobile number, email and password, signs in with those credentials, stays signed in across app restarts, and can sign out. Reuse the existing screens, components, theme tokens, static content and validation helpers; add a small account registry, session/throttle state and platform storage adapter. No backend or hosted identity provider is introduced.

## Technical Context

**Language/Version**: TypeScript ~6.0.3 (strict, extends `expo/tsconfig.base`)  

**Primary Dependencies**: Existing Expo ~58.1.1, React 19.3.0, React Native 0.88.1, react-native-web ^0.21.4. New runtime (approval required): `expo-secure-store`, `expo-crypto`. New dev tooling (approval required): `jest`, `jest-expo` ~58, `@testing-library/react-native` v13, `react-test-renderer` 19.3.0, `@types/jest`.  

**Storage**: Platform storage adapter — `expo-secure-store` on Android/iOS, browser `localStorage` on Web — holding an account registry plus session and sign-in-throttle records (`research.md` §1).  

**Testing**: Jest with the existing `jest-expo` preset and React Native Testing Library v13; 80% minimum for branches, functions, statements and lines; storage and crypto mocked with in-memory fakes.  

**Target Platform**: Android, iOS and Web via Expo.  

**Project Type**: Mobile + web client (`client/`); `server/` is unchanged.  

**Performance Goals**: Processing feedback within 1 second of submit; 60 fps interactions; no layout overlap or jank on supported screen sizes.  

**Constraints**: No backend/auth provider; no hardcoded secrets; no passwords in messages or logs; centralized colors (`client/src/theme/colors.json`) and static text; arrow functions only, no `any`; no new dependency without approval; strict TypeScript and tests must pass.  

**Scale/Scope**: One local account registry, 3 existing auth screens plus an authenticated state, roughly 6 new/changed source modules and their tests; small local account counts (no horizontal scale target).

All previously open choices (storage, password verifier, throttle duration, test tooling) are resolved in `research.md`; no unresolved clarification markers remain.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. Existing Code First | Extend current screens, hook, validation utils, content and theme; no rewrite; no extra features (password reset/OTP excluded). | PASS |
| II. Spec Is Source Of Truth | Covers FR-001–FR-018 only; 3 clarification answers integrated into spec before planning. | PASS |
| III. Feature/Responsibility Structure | New `services/auth/` and `hooks/useAuth.ts` inside canonical `client/src/`; UI, logic and storage separated; no new top-level folder. | PASS |
| IV. TypeScript Strictness | Strict already enabled; typed account/session/throttle models in `types/auth.types.ts`; no `any`. | PASS |
| V. Code Quality | Arrow functions, small helpers, user-friendly errors reused from centralized content. | PASS |
| VI. Firebase Discipline | No Firebase involved; no privileged or backend calls from screens. | PASS (N/A) |
| VII. Security | Salted verifier instead of plaintext; generic credential errors; no secrets hardcoded or logged; known local-only limitation documented in `research.md` §2. | PASS WITH ACTION |
| VIII. Testing | Tests for validation, registry, hook and screens; coverage thresholds enforced; no production data; Firebase emulator N/A. | PASS WITH ACTION |
| IX. Responsive UI / Visible States | Reuse existing layouts; add processing, error and authenticated states; no overlap/clipping. | PASS |
| X. Dependency Restraint | Runtime and dev dependencies are new; each requires explicit approval before tasks implement. | PASS WITH APPROVAL GATE |
| XI. Bug Fixes Preserve Specs | New feature; no spec change outside approved clarifications. | PASS |
| XII. Design Tokens / Static Content | Existing `theme/` JSON and `constants/authContent.ts` extended, not duplicated. | PASS |

**Gate result (pre-research)**: PASS with three actions — dependency approvals, test-tooling setup, and documenting the local-only password limitation.  
**Gate result (post-design)**: PASS — design artifacts (`research.md`, `data-model.md`, `contracts/ui-contract.md`, `quickstart.md`) satisfy every gate; the approval gate remains blocking for implementation.

## Project Structure

### Documentation (this feature)

```text
specs/002-signup-signin-validation/
├── plan.md              # This file (/speckit.plan output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── ui-contract.md   # Phase 1 output
├── checklists/
│   └── requirements.md  # Spec quality checklist
├── spec.md
└── tasks.md             # Phase 2 output (/speckit.tasks - not created here)
```

### Source Code (repository root)

```text
client/
├── App.tsx                              # Extended: authenticated state, session restore
├── src/
│   ├── screens/
│   │   ├── Splash/                      # Extended: signed-in launch path
│   │   ├── SignIn/                      # Extended: real submit, errors, throttle, loading
│   │   └── SignUp/                      # Extended: real submit, duplicate errors, loading
│   ├── components/
│   │   ├── AuthLayout/                  # Existing, reused
│   │   ├── FormField/                   # Existing, reused
│   │   └── PrimaryButton/              # Existing, reused (processing state)
│   ├── hooks/
│   │   ├── useAuthFlow.ts               # Extended: authenticated view, sign-out
│   │   └── useAuth.ts                   # New: signUp/signIn/signOut/restore/throttle
│   ├── services/
│   │   └── auth/
│   │       ├── authService.ts           # New: account registry, authenticate, session
│   │       ├── storage.ts               # New: native/web storage adapter
│   │       └── password.ts              # New: salted verifier helpers
│   ├── types/
│   │   └── auth.types.ts                # Extended: Account, Session, ThrottleState
│   ├── utils/
│   │   └── validation.ts                # Extended: name, length, normalization helpers
│   ├── constants/
│   │   └── authContent.ts               # Extended: duplicate/throttle/store-error copy
│   └── theme/                           # Existing colors.json/typography/spacing reused
├── jest.config.js                       # Coverage thresholds added
├── jest.setup.ts                        # Deprecated matcher import removed
├── package.json                         # Scripts + approved dependencies
└── tsconfig.json                        # Unchanged (strict)
```

**Structure Decision**: Client-only feature implemented inside the existing canonical `client/src/` layout. No `server/` changes, no navigation library, no new top-level folders. Storage, password and account logic live in `services/auth/`, UI stays in `screens/`, shared types in `types/`, rules in `utils/`, and copy/tokens in `constants/` and `theme/`.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| New runtime dependencies (`expo-secure-store`, `expo-crypto`) — Principle X | Accounts and signed-in state must survive restarts on native and Web; persisted salted verifier avoids plaintext storage | In-memory state loses data on restart (spec violation); plaintext storage violates security; AsyncStorage adds a dependency without encryption |
| New dev dependencies (Jest/RNTL set) — Principle X | Existing tests and coverage rule cannot run with current `package.json` | Removing tests violates non-negotiable Principle VIII; deprecated `jest-native` cannot be relied on with React 19 |
| Salted digest instead of a full slow KDF — Principle VII intent | No approved native KDF package is available; verifier still avoids plaintext and unique salts | Plaintext or unsalted digest is weaker; adding Argon2id/scrypt now needs another approval and is deferred until a real identity provider is introduced |
