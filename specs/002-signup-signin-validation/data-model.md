# Data Model: Signup/Signin Integration & Validation

**Feature**: `specs/002-signup-signin-validation/spec.md` | **Research**: `research.md`

## Entities

### Account

| Field | Rule |
|-------|------|
| `id` | Unique, stable identifier assigned at registration |
| `name` | Trimmed display name, 2–80 characters; letters (incl. accented), spaces, hyphens, apostrophes, periods; no digits-only or symbol-only values |
| `email` | Normalized (trimmed, lowercased) unique key; standard `local@domain.suffix` format |
| `phone` | Normalized digits (leading `+` preserved, separators removed) unique key; 10–15 digits |
| `passwordVerifier` | `{salt, digest, iterations, version}`; never plaintext, never logged or displayed |
| `createdAt` | Registration timestamp |

**Relationships**: One Account has at most one active Session; one Account has one Sign-In Throttle State.

### Registration Details

Input-only value object: `name`, `phone`, `email`, `password`, `confirmPassword`. Validated before an Account is created; password and confirmation must match exactly and password must be at least 8 characters.

### Sign-In Credentials

Input-only value object: `email`, `password`. Email is validated for presence/format and normalized before comparison; no sign-in attempt occurs when validation fails.

### Validation Error

`field` (one of the form field names or `form`) plus a user-friendly message from centralized content. Errors appear on submit, clear when the field is corrected, and are cleared on screen switch.

### Session

| Field | Rule |
|-------|------|
| `accountId` | Reference to the authenticated Account |
| `signedInAt` | Timestamp of successful sign-in |

Persisted across app closes/restarts; created only on successful sign-in and removed only by explicit sign-out.

### Sign-In Throttle State

| Field | Rule |
|-------|------|
| `failedCount` | Consecutive incorrect password attempts |
| `pauseUntil` | Timestamp until which attempts are blocked, or none |

Persisted with the session record so a restart cannot bypass the pause. Five consecutive failures set a 30-second pause; success resets the counter.

## Storage Records

Two logical records in the platform storage adapter (`research.md` §1): `accounts` (list of Account records keyed by normalized email/phone) and `auth` (Session plus Sign-In Throttle State). Sign-out deletes only the Session portion; the registry and throttle state remain.

## State Transitions

1. `No account` → `Account created`: all sign-up validations pass and normalized email/phone are unique.
2. `Account created` → `Session active`: correct credentials and no active pause; throttle counter resets.
3. `Session active` → `Session active (reopened)`: app restart restores the stored session.
4. `Session active` → `No session`: explicit sign-out.
5. `Wrong password` → `Throttled`: `failedCount` reaches 5; attempts blocked until `pauseUntil`.
6. `Throttled` → `Sign-in allowed`: pause expires or a successful sign-in resets the counter.
