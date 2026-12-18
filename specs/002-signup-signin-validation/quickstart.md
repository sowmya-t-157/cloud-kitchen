# Quickstart: Validate Signup/Signin Integration

**Feature**: `specs/002-signup-signin-validation/spec.md` | **Details**: `data-model.md`, `contracts/ui-contract.md`

## Prerequisites

- Node/npm and Expo tooling available; run all commands from `client/`.
- Dependency approvals obtained before setup: `expo-secure-store`, `expo-crypto`, and the Jest tooling listed in `research.md` §5.
- No backend or external identity provider is required.

## Setup

1. `npm install` after the approved dependencies are declared.
2. `npm run typecheck` — strict TypeScript must pass.
3. `npm test -- --watchAll=false` — unit tests pass.
4. `npm run test:coverage -- --watchAll=false` — branches, functions, statements and lines each at or above 80%.

## Validation Scenarios

| # | Scenario | Expected outcome |
|---|----------|------------------|
| 1 | Register with a valid name, phone, email and matching password | Account created; success message; routed to Sign In |
| 2 | Submit blank or malformed name/email/phone and mismatched passwords | No account; field-specific messages; other values kept |
| 3 | Register again with the same email or phone in another format | Blocked as duplicate with a field-specific message |
| 4 | Sign in with the registered email (mixed case/spaces) and password | Session created; authenticated state shown |
| 5 | Sign in with a wrong password | One generic incorrect-credentials message; no session |
| 6 | Sign in 5 times with a wrong password | 30-second pause message; attempts blocked until it ends |
| 7 | Close and reopen the app while signed in | Still signed in; no sign-in prompt |
| 8 | Sign out, then reopen | Authentication entry point shown; accounts still present |
| 9 | Switch Sign In → Sign Up → Sign In with text entered | Both forms cleared on each switch |
| 10 | Submit twice quickly on either form | One account creation or sign-in attempt only |

Run scenarios 1–10 in Expo Web and on an Android emulator; verify iOS on a device if available. Confirm no password value appears in any message or log during scenario 5.

## Automated coverage

Unit tests target validation helpers, the account registry, the auth hook (registration, duplicate detection, sign-in, throttle, persistence restore, sign-out) and both screens (field errors, generic credential error, navigation clearing, processing state). Storage and crypto are replaced with in-memory fakes; no production data is used.
