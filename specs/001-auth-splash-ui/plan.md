# Implementation Plan: Auth & Splash Screens UI

**Branch**: `001-auth-splash-ui` | **Date**: 2026-12-16 | **Spec**: `specs/001-auth-splash-ui/spec.md`
**Input**: Feature specification from `/specs/001-auth-splash-ui/spec.md`

## Summary

Deliver UI-only Splash, Sign In, and Sign Up screens for the Cloud Kitchen client (React Native + Expo) with a yellow brand theme. All colors are defined once in `client/src/theme/colors.json` and consumed via a typed theme module; all static copy is centralized in a constants module; no hardcoded colors or duplicated strings. No backend/auth integration, no data persistence. Navigation between the three screens uses local state (no new navigation dependency).

## Technical Context

**Language/Version**: TypeScript ~6.0.3 (strict, extends `expo/tsconfig.base`)  
**Primary Dependencies**: Expo ~58.1.1, React 19.3.0, React Native 0.88.1 (existing). No new runtime dependencies planned; Poppins font loading may require an Expo font package (approval required before adding).  
**Storage**: N/A (UI-only; local component state only)  
**Testing**: Jest + React Native Testing Library (to be added/configured in tasks; none currently configured in client). Manual quickstart validation required.  
**Target Platform**: Android, iOS, Web (Expo)  
**Project Type**: Mobile + web client (`client/`)  
**Performance Goals**: UI renders without perceptible delay; 60 fps interactions; no layout jank on navigation  
**Constraints**: UI-only (no auth/API/Firebase). No hardcoded colors or static text. Colors in `client/src/theme/colors.json` only. Poppins primary font. No unnecessary packages. Arrow functions only, no `any`.  
**Scale/Scope**: 3 screens (Splash, Sign In, Sign Up), 1 theme token file, 1 content/constants module, 1 validation utility, shared UI components as needed.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. Existing Code First | Inspected `client/` (minimal Expo starter: `App.tsx`, no `src/`). Extend by adding `src/` structure; no rewrites of server/spec infra. | PASS |
| II. Spec Is Source Of Truth | Plan covers only spec FR-001..FR-010 (3 screens, validation UI, yellow theme, centralized colors/content, UI-only). | PASS |
| III. Feature/Responsibility Structure | Uses canonical `client/src/` layout: `screens/`, `components/`, `theme/`, `constants/` (static content), `utils/`, `types/`, `hooks/` only if needed. UI separated from validation utils. | PASS |
| IV. TypeScript Strictness | `strict: true` already enabled. All new code typed; no `any`; shared types in `client/src/types/`. | PASS |
| V. Code Quality | Arrow functions only; small components; meaningful names; user-friendly validation messages. | PASS |
| VI. Firebase Discipline | No Firebase usage; no direct SDK calls. | PASS (N/A) |
| VII. Security | No secrets/tokens/password logging; password fields masked by default. | PASS |
| VIII. Testing (NON-NEGOTIABLE) | Tests required for validation logic and key screen flows. Client has no test runner today; tasks must add/configure test tooling and deliver tests (>=80% for touched logic where measurable). | PASS WITH ACTION |
| IX. Responsive UI / Visible States | Flex/ScrollView layouts, no overlap, inline validation error states. Loading/empty/data-fetch states N/A for static UI-only screens. | PASS |
| X. Dependency Restraint | No new runtime deps planned. Poppins font package only if approved; prefer existing Expo capabilities. | PASS WITH APPROVAL NOTE |
| XI. Bug Fixes Preserve Specs | N/A (new feature). | PASS |
| XII. Design Tokens / Static Content | Colors in `client/src/theme/colors.json`; typography/spacing tokens in `theme/` as needed; static text centralized; no duplication; Poppins primary font. | PASS |

**Gate result (pre-research)**: PASS (2 actions: test tooling setup, Poppins package approval if needed).

## Project Structure

### Documentation (this feature)

```text
specs/001-auth-splash-ui/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-contract.md
└── tasks.md             # created by /speckit.tasks
```

### Source Code (repository root)

```text
client/
├── App.tsx                              # entry; renders auth flow
├── src/
│   ├── screens/
│   │   ├── Splash/
│   │   │   ├── SplashScreen.tsx
│   │   │   ├── SplashScreen.styles.ts
│   │   │   └── index.ts
│   │   ├── SignIn/
│   │   │   ├── SignInScreen.tsx
│   │   │   ├── SignInScreen.styles.ts
│   │   │   └── index.ts
│   │   └── SignUp/
│   │       ├── SignUpScreen.tsx
│   │       ├── SignUpScreen.styles.ts
│   │       └── index.ts
│   ├── components/
│   │   ├── AuthLayout/
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── AuthLayout.styles.ts
│   │   │   └── index.ts
│   │   ├── FormField/
│   │   │   ├── FormField.tsx
│   │   │   ├── FormField.styles.ts
│   │   │   └── index.ts
│   │   └── PrimaryButton/
│   │       ├── PrimaryButton.tsx
│   │       ├── PrimaryButton.styles.ts
│   │       └── index.ts
│   ├── hooks/
│   │   └── useAuthFlow.ts               # local screen navigation state
│   ├── constants/
│   │   └── authContent.ts               # centralized static strings
│   ├── theme/
│   │   ├── colors.json                  # SINGLE source of truth for colors
│   │   ├── typography.json
│   │   ├── spacing.json
│   │   └── index.ts                     # typed token exports
│   ├── types/
│   │   └── auth.types.ts
│   └── utils/
│       └── validation.ts                # email/required/match validators
└── tests/ (or colocated *.test.tsx)     # per project test setup decided in tasks
```

**Structure Decision**: Mobile client-only feature under `client/src/` following the constitution's canonical client layout. No backend/server changes. Reusable form/button/layout components avoid duplication across Sign In and Sign Up.

## Phase 0: Research (complete)

See `specs/001-auth-splash-ui/research.md`. All clarifications resolved:
- Local-state navigation (no new dep)
- Colors in `theme/colors.json` + typed export
- Static content centralized
- Local validation utility
- Poppins constraint noted (approval if package needed)
- Responsive flex/ScrollView layout
- Test tooling gap identified for tasks phase

## Phase 1: Design & Contracts (complete)

- **Data model**: `specs/001-auth-splash-ui/data-model.md` (screen state, form state, theme/content entities)
- **Contract**: `specs/001-auth-splash-ui/contracts/ui-contract.md` (screen inputs/actions/validation outcomes)
- **Quickstart**: `specs/001-auth-splash-ui/quickstart.md` (manual validation scenarios)

### Post-Design Constitution Check

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Existing Code First | PASS | Extends empty client `src/`; no parallel implementations. |
| II. Spec Source of Truth | PASS | No extra features (no forgot-password, no social auth, no backend). |
| III. Structure | PASS | Matches canonical layout; shared components extracted. |
| IV. TypeScript Strictness | PASS | Types planned in `types/auth.types.ts`; no `any`. |
| V. Code Quality | PASS | Arrow functions, small units. |
| VI. Firebase Discipline | PASS | None used. |
| VII. Security | PASS | No secrets; no credential logging. |
| VIII. Testing | PASS WITH ACTION | Validation utils and screen flows to be tested; tooling setup in tasks. |
| IX. Responsive/States | PASS | Scrollable layouts, inline errors, no overlap. |
| X. Dependency Restraint | PASS WITH APPROVAL NOTE | Poppins font package may be needed; request approval before adding. |
| XI. Bug Fixes | PASS | N/A. |
| XII. Tokens/Static Content | PASS | `colors.json` single source; centralized content module; Poppins required. |

**Gate result (post-design)**: PASS. No unjustified violations.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | — | — |
