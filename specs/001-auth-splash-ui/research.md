# Research: Auth & Splash Screens UI

## Decision 1: Screen navigation without new dependencies
- **Decision**: Use local React state in the app root to switch between Splash, Sign In, and Sign Up screens.
- **Rationale**: Feature scope is UI-only with three screens; adding a navigation library would add an unnecessary dependency and conflicts with the "no integration / UI only" request and dependency restraint.
- **Alternatives considered**: React Navigation (rejected: new dependency, overkill for 3-screen UI-only flow); Expo Router (rejected: new dependency/structural change).

## Decision 2: Theme color source of truth
- **Decision**: Define all brand/theme colors in `client/src/theme/colors.json` and import them via a small typed theme export; no color literals in screen/component styles.
- **Rationale**: Directly satisfies user request and Constitution Principle XII (design tokens in JSON under `theme/`, no hardcoded colors). A single source enables reuse and consistent yellow theme.
- **Alternatives considered**: Inline style constants per screen (rejected: duplication/hardcoding); CSS variables (rejected: not the project convention).

## Decision 3: Static content source
- **Decision**: Store user-facing strings (titles, labels, button text, validation messages) in a centralized `client/src/constants/authContent.ts` (or equivalent single constants module) referenced by all screens.
- **Rationale**: Satisfies FR-007 and Constitution Principle XII (static content in separate files, no duplication).
- **Alternatives considered**: Inline strings in components (rejected: duplication/hard to review/change).

## Decision 4: Form state and validation (UI-only)
- **Decision**: Use local component state with a small shared validation utility (`client/src/utils/validation.ts`) for required-field, email-format, and password-match checks; show inline messages, no submission side effects.
- **Rationale**: Meets FR-004/FR-009 (clear inline feedback, no backend/integration). Shared validator avoids duplication across sign-in/sign-up.
- **Alternatives considered**: Form library (rejected: unnecessary dependency); per-screen ad-hoc validation (rejected: duplication).

## Decision 5: Poppins font handling
- **Decision**: Use Poppins as the primary font per constitution. Implementation will use an Expo-compatible font loading approach; if a new font package is required, request approval before adding it. Until loaded, fall back to system sans-serif to keep UI renderable.
- **Rationale**: Constitution Principle XII mandates Poppins; dependency restraint requires approval before adding packages. Planning records the constraint explicitly.
- **Alternatives considered**: System font only (rejected: conflicts with constitution); bundling custom font files without package (acceptable fallback if assets provided/approved).

## Decision 6: Layout and responsiveness
- **Decision**: Build screens with flex-based layouts, ScrollView for small screens, and safe-area-aware spacing; no absolute positioning that causes overlap.
- **Rationale**: Satisfies FR-008/SC-004 and Constitution Principle IX (no overlap, renders on supported mobile/web sizes).
- **Alternatives considered**: Fixed pixel layouts (rejected: break on small/large screens).

## Decision 7: Testing approach
- **Decision**: Use React Native Testing Library / Jest conventions if already present; otherwise define UI verification via manual quickstart scenarios and add test scaffolding in tasks phase only when test tooling is confirmed. Minimum: component render + validation behavior tests for sign-in/sign-up.
- **Rationale**: Constitution requires tests for important business logic/user flows, but no test runner is currently configured in `client/package.json`. Planning flags this as a setup task rather than guessing.
- **Alternatives considered**: Skip tests (rejected: constitution NON-NEGOTIABLE); add test stack now (deferred to tasks with approval awareness).
