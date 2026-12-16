# Quickstart: Auth & Splash Screens UI

## Prerequisites
- Node.js and npm installed.
- From repo root: `/Users/admin/Desktop/cloud-kitchen`.
- No backend, emulator, or external services required (UI-only).

## Run (manual validation)
1. Install dependencies (if needed):
   - `cd client && npm install`
2. Start the app:
   - `npm run web` (or `npm run ios` / `npm run android`)
3. Open the running app.

## Validation Scenarios

### Scenario 1: Splash screen (US1)
- Launch app.
- **Expect**: branded splash with Cloud Kitchen identity, yellow theme, and visible actions to continue to Sign In or Sign Up.
- Tap Sign In / Sign Up actions.
- **Expect**: navigates to the selected screen; no overlap/clipping.

### Scenario 2: Sign In UI + validation (US2)
- Navigate to Sign In.
- **Expect**: email + password fields, primary Sign In action, link to Sign Up.
- Tap Sign In with empty fields.
- **Expect**: clear inline required-field messages.
- Enter invalid email + any password, tap Sign In.
- **Expect**: clear invalid-email message.
- Tap "Sign Up" link.
- **Expect**: navigates to Sign Up.

### Scenario 3: Sign Up UI + validation (US3)
- Navigate to Sign Up.
- **Expect**: name, phone, email, password, confirm password fields, primary Create Account action, link to Sign In.
- Submit empty form.
- **Expect**: inline required messages per field.
- Enter invalid phone or invalid email.
- **Expect**: clear field-specific format message.
- Enter mismatched passwords.
- **Expect**: password-mismatch message.
- Tap "Sign In" link.
- **Expect**: navigates to Sign In.

### Scenario 4: Theme/content centralization (FR-006/FR-007)
- Inspect `client/src/theme/colors.json` and screen/styles files.
- **Expect**: color values defined once in `colors.json` and referenced via theme import; no hardcoded color literals in screens.
- Inspect static text source.
- **Expect**: labels/messages defined in a single constants module reused by screens.

### Scenario 5: Responsive check (FR-008)
- View on small and large mobile sizes and web width.
- **Expect**: no overlapping/clipped/unreachable elements; content scrolls when needed.

## Notes
- No network calls or auth integration are expected.
- Automated tests to be added in tasks phase per project test conventions/tooling.
