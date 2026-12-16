# Data Model: Auth & Splash Screens UI

> UI-only feature. Entities represent screen state and displayed values; no persistence or backend records.

## Entities

### 1. AuthScreen
- **Purpose**: Identifies which screen is active.
- **Values**: `splash` | `signIn` | `signUp`
- **Transitions**:
  - `splash` -> `signIn` (user chooses Sign In)
  - `splash` -> `signUp` (user chooses Sign Up)
  - `signIn` -> `signUp` (user taps sign-up link)
  - `signUp` -> `signIn` (user taps sign-in link)

### 2. SignInFormState
- **Fields**:
  - `email`: string (user input)
  - `password`: string (user input)
  - `showPassword`: boolean (visibility toggle, default false)
- **Validation rules**:
  - `email`: required, must match valid email format
  - `password`: required (non-empty)
- **UI error state**:
  - `emailError`: user-friendly message | empty
  - `passwordError`: user-friendly message | empty
  - `formError`: optional general message | empty

### 3. SignUpFormState
- **Fields**:
  - `name`: string (user input)
  - `phone`: string (user input)
  - `email`: string (user input)
  - `password`: string (user input)
  - `confirmPassword`: string (user input)
  - `showPassword`: boolean (default false)
  - `showConfirmPassword`: boolean (default false)
- **Validation rules**:
  - `name`: required, non-empty after trim
  - `phone`: required, valid phone format (UI-level)
  - `email`: required, valid email format
  - `password`: required, non-empty (no strength rule specified in UI scope)
  - `confirmPassword`: required, must equal `password`
- **UI error state**:
  - field-level errors for each input + optional general message

### 4. BrandTheme (token set)
- **Purpose**: Centralized reusable visual tokens (source of truth: `client/src/theme/colors.json`).
- **Fields** (conceptual):
  - `primary` (yellow brand)
  - `primaryDark` / `primaryLight` (yellow variants)
  - `background`
  - `surface`
  - `textPrimary`
  - `textSecondary`
  - `border`
  - `error`
  - `white`
- **Rule**: Screens/components reference tokens only; no ad-hoc color values.

### 5. AuthContent (static copy)
- **Purpose**: Centralized user-facing strings.
- **Fields**: splash title/tagline/CTA labels, sign-in/up titles, field labels, placeholders, button text, navigation prompts, validation messages.
- **Rule**: Defined once and reused; no duplicated literals across screens.

## Relationships
- `AuthScreen` determines which form/state is visible.
- Sign In / Sign Up screens read `BrandTheme` and `AuthContent`.
- Validation utilities read form state and produce field error messages (display only).

## Out of Scope
- No persisted user account entity, no auth session, no API payloads, no storage.
