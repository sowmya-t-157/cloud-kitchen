<!--
=== SYNC IMPACT REPORT ===
Version change: 1.8.0 → 1.9.0

Modified principles:
- None (all twelve principles unchanged)

Amended content:
- "Development Workflow" — commit message policy replaced with the
  Conventional Commits structure (`<type>(<scope>): <description>`); the
  previous capital-letter + simple-present-tense rule is superseded.

Added sections: none
Removed sections: none

Templates requiring updates:
- .specify/templates/plan-template.md ✅ verified generic
- .specify/templates/spec-template.md ✅ verified generic
- .specify/templates/tasks-template.md ✅ verified generic
- .specify/templates/constitution-template.md ✅ verified generic

Follow-up TODOs: propagate the Conventional Commits wording across frozen
historical spec docs (007/008/009/010 plan.md, 011 tasks.md) when those are
next touched.
-->

# CLoud kitchen Constitution

## Core Principles

### I. Existing Code First

- The existing codebase MUST be understood before making any change.
- New work MUST extend existing functionality instead of rewriting it.
- Existing components, services, hooks, and utilities MUST be reused before creating new ones.
- Features beyond what is specified MUST NOT be added.

**Rationale**: Rewrites and parallel implementations create drift, duplication, and
regressions; reuse keeps behaviour predictable and maintenance cheap.

### II. Specification Is The Source Of Truth

- The approved specification is the single source of truth for what gets built.
- Implementations MUST cover exactly what the specification requires — nothing more.
- Unclear requirements MUST be resolved by asking before implementing, never by guessing.
- Requirements MUST NOT be changed without explicit approval.

**Rationale**: This project follows Spec-Driven Development; unapproved deviations break
traceability between spec, plan, and code.

### III. Feature- And Responsibility-Based Structure

- Code MUST be organised by feature and responsibility following the canonical layouts in
  the "Project Structure Reference" section.
- UI, business logic, Firebase access, and utilities MUST remain separated.
- Components and functions MUST be written to be reusable; duplicated logic MUST be
  extracted into shared modules.

**Rationale**: A predictable structure lets contributors locate and reason about code
without archaeology.

### IV. TypeScript Strictness

- TypeScript strict mode MUST be enabled in every package.
- `any` MUST NOT be used; `unknown` combined with narrowing MUST be used instead.
- All functions, parameters, and exports MUST carry proper types.
- Shared types and interfaces MUST live in the owning workspace's dedicated `types/`
  directory as kebab-case `<domain>.types.ts` files (e.g., `client/src/types/`,
  `server/src/types/`).

**Rationale**: Strict typing eliminates entire bug classes at compile time and documents
intent.

### V. Code Quality

- Only arrow functions MUST be used; classes MUST NOT be used.
- Functions, components, and variables MUST use meaningful names drawn from the
  ubiquitous language.
- Functions MUST stay small and simple; unnecessary complexity MUST be avoided (DRY).
- Failure paths MUST include proper error handling, and error messages MUST be
  user-friendly.

### VI. Firebase Discipline

- All Firebase code MUST live inside `services/` or hooks; screens and components MUST
  NOT call Firebase directly.
- User data MUST be protected by Firebase Security Rules; unrestricted access MUST NOT
  exist in production.
- Authorization MUST NEVER rely on the frontend alone.
- Authentication errors MUST be handled properly.
- Security Rules MUST be tested whenever permissions change.

### VII. Security

- Passwords, tokens, API keys, and secrets MUST NOT be hardcoded.
- Secrets MUST come from environment variables and MUST NOT be committed to Git.
- Logs and errors MUST NOT expose sensitive information.

### VIII. Testing (NON-NEGOTIABLE)

- Every new feature MUST ship with tests covering its important business logic and user
  flows.
- Firebase functionality MUST be tested where required.
- Local testing involving Firebase MUST use the Firebase Emulator.
- Production data MUST NEVER be used for testing.
- Test coverage MUST stay above 80% for Branches, Functions, and Statements.

### IX. Responsive UI With Visible States

- The UI MUST render correctly on any Android version/model and on Web.
- Layouts MUST NOT contain overlapping elements on any supported screen size.
- Data-driven screens MUST show a loading indicator while data is being fetched.
- Screens MUST show a user-friendly error message when data fails to load.
- Screens MUST show an empty message when no data is available.

### X. Dependency Restraint

- Packages MUST NOT be added unnecessarily.
- Approval MUST be obtained before adding any new dependency.
- Existing packages MUST be preferred over introducing new ones.

### XI. Bug Fixes Preserve Specifications

- The specification MUST be checked before fixing any bug.
- Fixes MUST correct the implementation without changing requirements.
- Changing the specification requires prior approval.
- Tests MUST be updated whenever observable behaviour changes.

### XII. Design Tokens And Static Content

- Design tokens (colours, typography, spacing) MUST be defined in JSON files under
  `theme/` (`colors.json`, `typography.json`, `spacing.json`).
- Colour codes MUST be stored in `.json` files and reused throughout the application;
  hardcoded colours are prohibited.
- Static content MUST live in separate files and be reused where required.
- Colours, fonts, and static text MUST NOT be duplicated in multiple places.
- Poppins MUST be used as the primary font.

## Project Structure Reference

The structures below are canonical. Features MUST extend these layouts; new top-level
folders require a constitution amendment.

### Client (React Native + Expo)

```text
src/
│
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.styles.ts
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   │
│   └── OrderCard/
│       ├── OrderCard.tsx
│       ├── OrderCard.styles.ts
│       ├── OrderCard.test.tsx
│       └── index.ts
│
├── screens/
│   ├── Menu/
│   │   ├── MenuScreen.tsx
│   │   ├── MenuScreen.styles.ts
│   │   └── MenuScreen.test.tsx
│   │
│   └── Orders/
│       ├── OrdersScreen.tsx
│       ├── OrdersScreen.styles.ts
│       └── OrdersScreen.test.tsx
│
├── hooks/
│   ├── useOrders.ts
│   ├── useNotifications.ts
│   └── useAuth.ts
│
├── services/
│   ├── api/
│   │   ├── apiClient.ts
│   │   ├── orderApi.ts
│   │   └── menuApi.ts
│   │
│   └── notifications/
│       └── notificationService.ts
│
├── store/
│   ├── authStore.ts
│   ├── orderStore.ts
│   └── menuStore.ts
│
├── navigation/
│   ├── AppNavigator.tsx
│   ├── AuthNavigator.tsx
│   └── types.ts
│
├── types/
│   ├── order.types.ts
│   ├── menu.types.ts
│   └── user.types.ts
│
├── utils/
│   ├── currency.ts
│   ├── validation.ts
│   └── date.ts
│
└── theme/
    ├── colors.json
    ├── typography.json
    └── spacing.json
```

### Backend (Cloud Functions, layered workspace)

All server-side logic lives exclusively in the `server/` Cloud Functions workspace.
A standalone HTTP server MUST NOT be introduced; the layers exist to organize
callable logic, not to serve Express-style routes.

```text
server/                        # Cloud Functions workspace — all server-side logic
│
├── src/
│   ├── index.ts               # Entry point — Firebase tooling loads this; deploys every export
│   ├── app.ts                 # Composition root — assembles callable exports from routes
│   │
│   ├── routes/
│   │   └── health.routes.ts   # Declares onCall triggers → middleware-wrapped controller calls
│   │
│   ├── controllers/
│   │   └── health.controller.ts  # Orchestrates validator → service; shapes responses
│   │
│   ├── middlewares/
│   │   └── error.middleware.ts   # Callable handler wrappers (error mapping today; auth later)
│   │
│   ├── validators/
│   │   └── health.validator.ts   # Payload validation rules per callable domain
│   │
│   ├── services/
│   │   └── health.service.ts     # ALL privileged Firebase-Admin access lives here
│   │
│   ├── config/
│   │   └── adminApp.ts           # firebase-admin bootstrap (lazy singleton)
│   │
│   ├── utils/
│   │   └── logger.ts             # Structured logging wrappers for callables
│   │
│   └── types/
│       └── health.types.ts       # Shared server-side types & interfaces (Principle IV)
│
├── tests/                     # Mirrors src/ 1:1 — same nesting, *.test.ts suffix
│   ├── config/adminApp.test.ts
│   ├── controllers/health.controller.test.ts
│   ├── middlewares/error.middleware.test.ts
│   ├── routes/health.routes.test.ts
│   ├── services/health.service.test.ts
│   ├── utils/logger.test.ts
│   └── validators/health.validator.test.ts
│
├── package.json               # Dependencies: firebase-admin, firebase-functions
├── tsconfig.json              # Strict TypeScript config — src only → lib/ (production)
├── tsconfig.test.json         # Strict TypeScript config — src + tests → .test-out/
└── lib/                       # Compiled JS output (gitignored; never contains tests)
```

Naming conventions: plural layer folders; kebab-case files suffixed with their layer
(`*.routes.ts`, `*.controller.ts`, `*.middleware.ts`, `*.validator.ts`, `*.service.ts`,
`*.types.ts`); unit tests mirror the source tree under `tests/`. Responsibilities:
validators check payloads, controllers orchestrate and shape responses, middlewares
wrap handlers cross-cuttingly, services own privileged SDK access, config bootstraps
platform SDKs, utils hold generic helpers. Production builds compile `src/` only, so
deployed bundles never contain test artifacts.

Canonical repo-root platform artifacts, managed by Firebase tooling:

```text
firebase.json                 # CLI control center: functions source, hosting, emulators
.firebaserc                   # Project alias → real project id mapping
firestore.rules               # Server-side data access policy
firestore.indexes.json        # Declared Firestore query indexes
```

> **History**: v1.5.0 retired the standalone Express HTTP server; v1.6.0 introduced a
> flat `functions/` workspace; v1.7.0 renamed it `server/` with layered layout and
> mirrored tests; v1.8.0 extended the layer set (validators · middlewares · utils ·
> config) and added the `app.ts` composition root, all on callable semantics. Health
> verification is performed by the deployed health callable, not a standalone endpoint.

## Development Workflow

- Commits and pushes MUST NOT be made until explicitly instructed.
- Commit messages MUST follow the Conventional Commits structure:
  `<type>(<scope>): <imperative description>` (e.g., `feat(client): hide password
  checklist when password meets all rules`).
- Allowed types: `feat`, `fix`, `docs`, `test`, `chore`, `refactor`, `style`,
  `build`, `ci`, `perf`, `revert`.
- Scope is optional and MUST be a short workspace/module identifier (e.g.,
  `client`, `server`, `spec`, `android`); descriptions MUST be lowercase,
  imperative, and free of a trailing period.
- Lint, typecheck, and unit tests MUST pass before work is considered complete.

## Governance

- This constitution supersedes all other practices and documentation when they conflict.
- Amendments MUST be documented, approved, and accompanied by a propagation plan;
  dependent artifacts (templates, specs, plans, agent guidance) MUST be updated in the
  same change.
- Versioning follows semantic versioning: MAJOR for incompatible governance/principle
  removals or redefinitions, MINOR for new principles or materially expanded guidance,
  PATCH for clarifications and non-semantic refinements.
- All PRs and reviews MUST verify compliance with these principles; complexity MUST be
  justified against them.

**Version**: 1.9.0 | **Ratified**: 2026-08-21 | **Last Amended**: 2026-09-08
