# Feature Specification: Signup/Signin Integration & Validation

**Feature Branch**: `002-signup-signin-validation`  
**Created**: 2026-12-16  
**Status**: Draft  
**Input**: User description: "Integrate the signup and signin with logically, and add the validations for the signup and signin, email, mobile number and name."

## Clarifications

### Session 2026-12-16

- Q: When the app is closed and reopened, what happens to the account and the signed-in state? → A: The account is saved and the user stays signed in after reopening.
- Q: What happens after several wrong password attempts? → A: After 5 wrong tries, a short pause is required before another attempt is accepted.
- Q: What happens to text already typed when switching between sign-in and sign-up? → A: Both forms are cleared when switching in either direction.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Register a Valid Account (Priority: P1)

As a new user, I can complete the sign-up form with my name, mobile number, email, and password. Once every entry passes validation and my email and mobile number are unused, my account is created and I am clearly told to sign in with those credentials. Registration and sign-in now work as one connected journey rather than isolated screens.

**Why this priority**: Account creation is the entry point to the whole authentication journey; without a valid, successfully registered account there is nothing to sign in with.

**Independent Test**: Can be fully tested by submitting a complete, valid registration and confirming an account is created and the user is directed to sign in — delivering a working end-to-end registration slice on its own.

**Acceptance Scenarios**:

1. **Given** a user is on the sign-up screen with all fields filled with valid, unused values, **When** they submit the form, **Then** an account is created and a success message directs them to sign in.
2. **Given** a user submits a sign-up form with an empty or invalid name, email, or mobile number, **When** validation runs, **Then** no account is created and a field-specific, user-friendly message explains what must be corrected.
3. **Given** a user submits an email or mobile number that is already registered, **When** the uniqueness check completes, **Then** no duplicate account is created and a clear message identifies the conflicting field.
4. **Given** a user enters a password and a different confirmation, **When** they submit, **Then** no account is created and a message explains that the passwords do not match.

---

### User Story 2 - Sign In With Registered Credentials (Priority: P1)

As a returning user, I can enter the email and password from my registered account and gain access when they match. When they do not match, I get a clear, non-sensitive message and remain on the sign-in screen so I can try again.

**Why this priority**: Signing in is the primary way returning users reach their account and is equally critical to a usable authentication flow.

**Independent Test**: Can be fully tested by signing in with credentials of an account created through registration and confirming access is granted; invalid credentials can be tested independently with the same screen.

**Acceptance Scenarios**:

1. **Given** an account was registered successfully, **When** the user submits its email and password on the sign-in screen, **Then** the user is authenticated and granted access to the application.
2. **Given** the user submits an unregistered email or a wrong password, **When** sign-in is attempted, **Then** access is denied and a single generic message tells them the credentials are incorrect without revealing which value was wrong.
3. **Given** the user leaves the email or password empty or enters a malformed email, **When** they submit, **Then** a field-specific validation message is shown and no sign-in attempt is made.
4. **Given** an email is entered with surrounding spaces or different letter casing, **When** the user signs in, **Then** it is treated as the same registered email.

---

### User Story 3 - Validation Feedback Across Both Forms (Priority: P2)

As a user filling in either the sign-up or sign-in form, I receive immediate, specific, and consistent feedback for required, malformed, or mismatched entries so I can correct my input without guessing.

**Why this priority**: Reliable validation prevents bad data from entering the system and reduces failed attempts, but it builds on the core registration and sign-in journeys established in P1.

**Independent Test**: Can be fully tested by entering each invalid value (blank name, invalid email, invalid mobile number, short or mismatched password) and confirming the correct message appears and clears when the value is fixed.

**Acceptance Scenarios**:

1. **Given** a required field is left blank on either form, **When** the user submits, **Then** a message identifies that specific field as required.
2. **Given** an email lacks a valid structure such as a missing "at" sign or domain suffix, **When** the user submits, **Then** a message explains the email format is invalid.
3. **Given** a mobile number contains letters, invalid characters, or too few or too many digits, **When** the user submits, **Then** a message explains the mobile number format is invalid.
4. **Given** a name contains only spaces or unsupported characters, or exceeds the allowed length, **When** the user submits, **Then** a message explains the name is invalid.
5. **Given** a field error is displayed, **When** the user edits that field to a valid value, **Then** the error is removed and the corrected value is used on the next submission.

---

### User Story 4 - Maintain and End the Signed-In State (Priority: P3)

As a signed-in user, I remain authenticated while I use the application and can deliberately sign out to return to the authentication entry point. As a user on either authentication screen, I can move between sign-in and sign-up in one action and return to my previous entries where appropriate.

**Why this priority**: Session continuity and clear exit/navigation complete the logical integration but are not required to prove the core registration and sign-in journeys.

**Independent Test**: Can be fully tested by signing in, confirming the authenticated state persists across normal use, signing out, and confirming the authentication entry screen is shown again.

**Acceptance Scenarios**:

1. **Given** the user has signed in successfully, **When** they close and reopen the app or continue using it, **Then** they remain signed in and are not asked to sign in again.
2. **Given** the user is signed in, **When** they choose to sign out, **Then** the authenticated state is ended and the authentication entry point is shown.
3. **Given** the user is on the sign-in screen with text entered, **When** they choose the sign-up action or vice versa, **Then** the other screen is shown and both forms are cleared of previously entered text and errors.
4. **Given** a sign-up or sign-in submission is in progress, **When** the user submits repeatedly, **Then** only one account creation or sign-in attempt occurs and the interface remains stable.

---

### Edge Cases

- What happens when a user submits with leading/trailing spaces in the name, email, or mobile number? Values are trimmed and validated on the normalized value; a valid normalized value is accepted.
- What happens when an email uses mixed casing or a mobile number is formatted with spaces, dashes, parentheses, or a leading country code? Both are normalized for uniqueness and sign-in so the same account is recognized.
- What happens when a name includes hyphens, apostrophes, periods, or accented letters? These are accepted; digits-only or symbol-only names are rejected.
- What happens when the account store is unavailable or a submission fails unexpectedly? A user-friendly error with a retry path is shown, no partial account is created, and no signed-in state is granted.
- What happens when the user taps the submit action repeatedly or navigates away during a submission? Only one operation is performed and no duplicate account or conflicting state is produced.
- What happens when a user enters an extremely long name, email, or mobile number? Validation rejects values beyond the allowed limits while the layout remains intact without overlap or clipping.
- What happens when a user tries to sign in before any account exists? A clear message informs them that the credentials are incorrect and no account detail is disclosed.
- What happens when a user enters 5 incorrect passwords in a row? Further attempts are paused briefly, a clear message explains the pause, and attempts are allowed again after the pause ends.
- What happens when form errors are shown and the user switches between sign-in and sign-up? Entered text and errors are cleared on both screens so neither shows stale entries or misleading feedback.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The sign-up flow MUST collect a full name, mobile number, email address, password, and password confirmation, and MUST create an account only after all values pass validation.
- **FR-002**: Name validation MUST require a non-blank value of between 2 and 80 normalized characters, MUST allow letters (including accented letters), spaces, hyphens, apostrophes, and periods, and MUST reject digit-only or symbol-only values.
- **FR-003**: Email validation MUST require a non-blank value in a standard `local@domain.suffix` format, MUST trim surrounding whitespace, MUST treat letter casing as insignificant, and MUST reject values containing internal whitespace or an invalid structure.
- **FR-004**: Mobile number validation MUST require a non-blank value containing only digits with an optional leading `+` and common separators (spaces, dashes, parentheses), MUST accept between 10 and 15 digits after normalization, and MUST reject letters or other characters.
- **FR-005**: Password validation MUST require a non-blank value of at least 8 characters, MUST require a confirmation that matches exactly, MUST keep password input masked by default, and MUST NOT display or log the entered or stored password.
- **FR-006**: The system MUST reject registration when the submitted email or normalized mobile number matches an existing account, and MUST identify the conflicting field in the message without exposing other account details.
- **FR-007**: On successful registration, the system MUST create the account, confirm success to the user, and route the user to the sign-in flow with the registered email ready for use.
- **FR-008**: The sign-in flow MUST collect an email address and password, MUST validate that both are present and that the email is well-formed before attempting authentication, and MUST NOT attempt sign-in when validation fails.
- **FR-009**: Sign-in MUST authenticate by comparing the submitted credentials against registered accounts, MUST grant access on a match, and MUST deny access on any mismatch.
- **FR-010**: When credentials are incorrect, the system MUST show one consistent, user-friendly message that does not reveal whether the email or the password was wrong.
- **FR-011**: Both forms MUST show field-specific validation feedback on submission, MUST clear a field's error when that field is corrected, and MUST keep all other entered values intact when an error is shown.
- **FR-012**: Both flows MUST present a clear processing state while a submission is in progress and MUST prevent duplicate submissions so that at most one account creation or sign-in attempt is performed per user action.
- **FR-013**: After a successful sign-in, the system MUST maintain an authenticated state for the current session, and MUST allow the user to explicitly sign out to end that state and return to the authentication entry point.
- **FR-014**: The system MUST support one-action navigation between the sign-in and sign-up screens from both screens, MUST present the authentication entry point to users who are not signed in, and MUST clear entered text and errors from both forms when switching between them.
- **FR-015**: If account creation or sign-in cannot be completed because the underlying account store is unavailable or fails, the system MUST show a user-friendly error with a retry path, MUST NOT create a partial account, and MUST NOT grant an authenticated state.
- **FR-016**: The registered account details (name, normalized mobile number, normalized email, and a protected password credential) MUST be retained so that a successfully registered user can sign in later with the same email and password.
- **FR-017**: Registered accounts and the signed-in state MUST remain available after the app is closed and reopened, and MUST end only when the user explicitly signs out.
- **FR-018**: After 5 consecutive incorrect password attempts, the system MUST pause further sign-in attempts for a short period, MUST show a clear message explaining the pause, MUST accept attempts again once the pause ends, and MUST reset the consecutive-failure count after a successful sign-in.

### Key Entities

- **Account**: A registered user's record, identified by a unique normalized email and unique normalized mobile number, holding the user's full name and a protected password credential; created only after successful sign-up validation.
- **Registration Details**: The information provided during sign-up — full name, mobile number, email address, password, and password confirmation — validated before an Account is created.
- **Sign-In Credentials**: The email address and password supplied on the sign-in screen, validated and compared against registered Accounts to establish a session.
- **Validation Error**: A field identifier paired with a user-friendly message shown when a submitted value fails a required, format, uniqueness, or matching rule.
- **Session**: The state representing a successfully authenticated Account, preserved across app closes and restarts and ended only when the user signs out.
- **Sign-In Throttle State**: The number of consecutive failed password attempts and any active pause, reset after a successful sign-in.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of invalid submissions (blank, malformed, mismatched, duplicate, or over-length values) are rejected before an account is created or a sign-in attempt succeeds during acceptance testing.
- **SC-002**: 100% of accounts created through sign-up can sign in successfully with the same email and password on the first attempt during verification.
- **SC-003**: At least 95% of users complete registration with valid details on their first attempt in a usability review, with no field-specific confusion.
- **SC-004**: 100% of attempts to register with an already-used email or mobile number are blocked and produce a clear field-specific message during verification.
- **SC-005**: Users receive a clear, field-specific error for 100% of invalid inputs, and the error disappears for 100% of fields once corrected during verification.
- **SC-006**: No password value or other sensitive credential appears in any user-facing message, error, or log during security review.
- **SC-007**: Users see a processing response within 1 second of submitting either form and can recover from a failed submission by retrying without re-entering valid values.
- **SC-008**: 100% of signed-in users remain signed in after the app is closed and reopened, and 100% of explicit sign-outs return the user to the authentication entry point during verification.
- **SC-009**: After 5 consecutive wrong passwords, 100% of further attempts are blocked until the pause ends and 100% of attempts succeed again after the pause in verification.

## Assumptions

- No external identity provider or backend authentication service is configured for this iteration; "logically integrate" therefore means registration, sign-in, and session state work end-to-end within the application using a shared account store. Connecting a hosted identity provider is a separate future change.
- Sign-in uses the registered email address as the identifier; sign-in by mobile number is out of scope for this iteration.
- Mobile numbers accept 10 to 15 digits after normalization, with an optional leading `+` and common separators; SMS/OTP or carrier verification is not included.
- Names accept 2 to 80 characters including spaces, hyphens, apostrophes, periods, and accented letters; digits-only or symbol-only names are invalid.
- Passwords require at least 8 characters and a matching confirmation; password reset and recovery are out of scope.
- Duplicate detection normalizes email (trimmed and case-insensitive) and mobile number (separators removed) before comparison.
- Registered accounts and the signed-in state are stored on the device by the chosen persistence mechanism; no server-side account store is assumed for this iteration, and sign-out is the only intentional way to end the signed-in state.
- The existing yellow-themed screens, centralized colour values, centralized static text, reusable form components, and existing validation utilities from the UI-only feature are reused rather than replaced.
- All user-facing validation and status text is in English for this iteration.
