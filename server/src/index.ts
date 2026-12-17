import { onCall } from 'firebase-functions/v2/https';
import { beforeUserCreated, beforeUserSignedIn, HttpsError } from 'firebase-functions/v2/identity';
import { beginRegistrationRequest, assertUserProfileExists, consumeRegistrationForUser } from './services/auth.service';
import { isGmailEmail, normalizeEmail } from './utils/validation';

export const beginRegistration = onCall(async (request) => {
  return beginRegistrationRequest((request.data ?? {}) as { name?: unknown; phone?: unknown; email?: unknown });
});

export const beforecreated = beforeUserCreated(async (event) => {
  const email = normalizeEmail(event.data?.email ?? '');
  if (!isGmailEmail(email)) {
    throw new HttpsError('invalid-argument', 'A valid Gmail address is required.');
  }
  await consumeRegistrationForUser(event.data?.uid ?? '', email);
});

export const beforesignedin = beforeUserSignedIn(async (event) => {
  const email = normalizeEmail(event.data?.email ?? '');
  if (!isGmailEmail(email)) {
    throw new HttpsError('invalid-argument', 'A valid Gmail address is required.');
  }
  await assertUserProfileExists(event.data?.uid ?? '');
});
