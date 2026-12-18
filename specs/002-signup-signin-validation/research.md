# Research: Signup/Signin Integration & Validation

**Feature**: `specs/002-signup-signin-validation/spec.md` | **Date**: 2026-12-16

## 1. Account and session storage across restarts

- **Decision**: Introduce one platform storage adapter: `expo-secure-store` on Android/iOS and browser `localStorage` on Web. Store the account registry as a serialized list and the signed-in state as `{accountId, signedInAt}` in the same adapter. Sign-out deletes only the signed-in state, never the accounts.
- **Rationale**: The spec requires accounts and the signed-in state to survive closing and reopening the app, with no backend in scope. SecureStore encrypts data at rest on native; Web uses the browser's own origin-scoped storage. One adapter keeps the service platform-agnostic and testable with an in-memory fake.
- **Alternatives considered**: `expo-sqlite` (powerful but Web needs WASM plus COEP/COOP headers — excessive for a small local registry); `@react-native-async-storage/async-storage` (new dependency, unencrypted, duplicates SecureStore semantics); `expo-file-system` (no Web support, manual encryption); hosted auth provider (out of scope for this iteration).
- **Approval gate**: `expo-secure-store` is a new dependency and requires approval before implementation.

## 2. Password handling

- **Decision**: Never store, return, or log plaintext. Store a salted one-way verifier `{salt, digest, iterations, version}` generated via `expo-crypto` random bytes plus a digest helper; compare verifiers in constant shape. Use a 30-second pause after 5 consecutive wrong passwords.
- **Rationale**: The spec requires a "protected password credential" and forbids exposing passwords in messages or logs. A unique salt per account prevents identical-password detection; the verifier makes tests deterministic without plaintext assertions.
- **Alternatives considered**: Plaintext in storage (violates security principle); fast unsalted SHA-256 (vulnerable to rainbow tables); native KDF package such as Argon2id/scrypt (stronger but another dependency and approval, deferred until a real identity provider is introduced).
- **Known limitation**: Local-only auth is a device-local convenience, not a security boundary; anyone with device/app-data access can tamper with the store. Documented in the plan; a hosted provider is the future remedy.

## 3. Failed-attempt throttle

- **Decision**: 5 consecutive incorrect password attempts trigger a 30-second pause; the failure count and pause-until timestamp are stored with the session state so a restart cannot bypass the pause. A successful sign-in resets the counter; the correct-password comparison remains generic in its error message.
- **Rationale**: Resolves the "short pause" clarification with a concrete, testable value; persisting it prevents trivial bypass by reopening the app.
- **Alternatives considered**: No limit (spec clarification explicitly rejects this); permanent lockout (requires password reset, which is out of scope); in-memory-only counter (trivial bypass after restart).

## 4. Validation and normalization

- **Decision**: Extend the existing `utils/validation.ts` with `validateName`, `validatePasswordLength`, `normalizeEmail` (trim + lowercase) and `normalizePhone` (trim, keep leading `+`, strip separators). Keep existing email/phone/match helpers as the base rules. Uniqueness and sign-in compare normalized values; display values are preserved as entered.
- **Rationale**: Reuses existing code and satisfies FR-002..FR-006 without duplicating rules between screens.
- **Alternatives considered**: Separate validation modules per screen (duplication, drift); third-party validation library (new dependency, unjustified for four rules).

## 5. Test tooling and coverage

- **Decision**: Add dev dependencies `jest`, `jest-expo` (SDK 58 aligned), `@testing-library/react-native` v13, `react-test-renderer` matching React 19.3, and `@types/jest`. Add scripts `test`, `test:watch`, `test:coverage`, `typecheck`. Remove the deprecated `@testing-library/jest-native` import from `jest.setup.ts` and add coverage thresholds of 80% for branches/functions/statements/lines.
- **Rationale**: The existing `jest.config.js` already targets the `jest-expo` preset, but none of its dependencies or scripts are installed; RNTL v13 provides the matchers the tests use without an extra legacy package.
- **Alternatives considered**: Keep `@testing-library/jest-native` (deprecated); add `ts-jest`/custom Babel config (redundant with `jest-expo`); Vitest/Jest 30 (misaligned with Expo 58 preset).
- **Approval gate**: These are new dev dependencies and require approval before implementation.

## 6. Navigation and form state

- **Decision**: Keep the current local-state flow in `App.tsx` but extend it with an authenticated view and sign-out action. Each auth screen owns its form state and resets it on unmount; switching screens therefore clears text and errors as clarified.
- **Rationale**: Matches the existing `useAuthFlow` pattern, avoids a navigation dependency, and implements the Q3 answer without new packages.
- **Alternatives considered**: Adding a navigation library (new dependency, unnecessary for three screens); lifting form state to App (would preserve text, contradicting the clarification).
