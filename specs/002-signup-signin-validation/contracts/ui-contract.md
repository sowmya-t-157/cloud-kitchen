# UI Contract: Authentication Flow

**Feature**: `specs/002-signup-signin-validation/spec.md` | **Scope**: client screens and observable states

## Screens

### Splash

| Element | Behavior |
|---------|----------|
| Continue actions | Move to Sign In or Sign Up in one action |
| Signed-in launch | Shows the authenticated state instead when a stored Session exists |

### Sign Up

| Element | Behavior |
|---------|----------|
| Inputs | Name, phone, email, password (masked), confirm password (masked) |
| Submit | Validates all fields; creates an account only when valid and email/phone are unused |
| Success | Confirms creation and routes to Sign In with the email ready |
| Failure | Field-specific messages for empty/invalid/duplicate/mismatch values; entries remain |
| In progress | Processing state shown; repeated taps create at most one account |
| Navigation link | Moves to Sign In and clears both forms' text and errors |

### Sign In

| Element | Behavior |
|---------|----------|
| Inputs | Email, password (masked) |
| Submit | Validates presence/email format, then authenticates against registered accounts |
| Success | Establishes a persisted Session and shows the authenticated state |
| Failure | One generic "incorrect credentials" message; no detail about which field failed |
| Throttle | After 5 consecutive wrong passwords, shows a pause message and rejects attempts for 30 seconds |
| In progress | Processing state shown; repeated taps perform at most one attempt |
| Navigation link | Moves to Sign Up and clears both forms' text and errors |

### Authenticated State

| Element | Behavior |
|---------|----------|
| Launch | Restored automatically when a Session is stored |
| Sign out | Removes the Session and returns to the authentication entry point |

## Observable Error Messages

| Condition | Message key |
|-----------|-------------|
| Required field empty | `<field>Required` |
| Invalid email / phone / name / short password / mismatch | `<field>Invalid` / `passwordMismatch` |
| Duplicate email or phone | `emailDuplicate` / `phoneDuplicate` |
| Credentials incorrect | `credentialsInvalid` |
| Throttled | `tooManyAttempts` |
| Store unavailable | `storeUnavailable` with retry |

All messages live in the centralized content module and contain no password values or account details.
