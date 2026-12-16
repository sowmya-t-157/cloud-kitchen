# UI Contract: Auth & Splash Screens

UI-only contract (no network/API). Defines screen inputs, actions, and visible outcomes.

## Splash Screen
- **Displays**: brand name/logo area, tagline, primary CTA(s) to continue.
- **Actions**:
  - `Continue to Sign In` -> navigates to Sign In screen.
  - `Create Account` (or equivalent) -> navigates to Sign Up screen.
- **States**: default only (static).

## Sign In Screen
- **Inputs**:
  | Field | Type | Required | Validation |
  |---|---|---|---|
  | Email | email text | yes | non-empty, valid email format |
  | Password | secret text | yes | non-empty |
- **Actions**:
  - `Sign In` -> runs client-side validation; on invalid shows inline errors; on valid shows no backend action (UI-only, may show success/placeholder state or no-op).
  - `Go to Sign Up` -> navigates to Sign Up screen.
  - `Toggle password visibility` -> shows/hides password text.
- **Errors (user-facing)**:
  - Missing email/password: field-specific required message.
  - Invalid email: email-format message.

## Sign Up Screen
- **Inputs**:
  | Field | Type | Required | Validation |
  |---|---|---|---|
  | Name | text | yes | non-empty after trim |
  | Phone | phone text | yes | non-empty, valid phone format |
  | Email | email text | yes | non-empty, valid email format |
  | Password | secret text | yes | non-empty |
  | Confirm password | secret text | yes | matches password |
- **Actions**:
  - `Create Account` -> runs client-side validation; on invalid shows inline errors; on valid no backend action (UI-only).
  - `Go to Sign In` -> navigates to Sign In screen.
  - Password visibility toggles for password/confirm fields.
- **Errors (user-facing)**:
  - Missing required fields: field-specific messages.
  - Invalid email: email-format message.
  - Invalid phone: phone-format message.
  - Password mismatch: confirmation-mismatch message.

## Theme/Content Contract
- All colors consumed from `client/src/theme/colors.json` (single source).
- All static strings consumed from centralized content/constants module.
- No hardcoded color values or duplicated copy in screens.
