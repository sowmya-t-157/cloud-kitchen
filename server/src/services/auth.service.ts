import { randomUUID } from 'crypto';
import { HttpsError } from 'firebase-functions/v2/https';
import { getDb } from '../config/firestore';
import { RegistrationRequest, UserProfile } from '../types/auth.types';
import { isGmailEmail, isValidName, isValidPhone, normalizeEmail, normalizePhone } from '../utils/validation';

type BeginRegistrationInput = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
};

export const beginRegistrationRequest = async (input: BeginRegistrationInput): Promise<{ requestId: string }> => {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const phone = typeof input.phone === 'string' ? input.phone.trim() : '';
  const email = typeof input.email === 'string' ? normalizeEmail(input.email) : '';
  const normalizedPhone = normalizePhone(phone);

  if (!isValidName(name)) {
    throw new HttpsError('invalid-argument', 'Invalid name.');
  }
  if (!isValidPhone(phone)) {
    throw new HttpsError('invalid-argument', 'Invalid phone number.');
  }
  if (!isGmailEmail(email)) {
    throw new HttpsError('invalid-argument', 'A valid Gmail address is required.');
  }

  const db = getDb();
  const phoneRef = db.collection('phoneIndexes').doc(normalizedPhone);
  const phoneSnap = await phoneRef.get();
  if (phoneSnap.exists) {
    throw new HttpsError('already-exists', 'Phone number is already in use.');
  }

  const requestId = randomUUID();
  const request: RegistrationRequest = {
    name,
    phone,
    email,
    normalizedEmail: email,
    normalizedPhone,
    createdAt: new Date().toISOString(),
    consumedAt: null,
  };
  await db.collection('registrationRequests').doc(requestId).set(request);
  return { requestId };
};

export const consumeRegistrationForUser = async (uid: string, email: string | undefined): Promise<void> => {
  const normalizedEmail = normalizeEmail(email ?? '');
  if (!isGmailEmail(normalizedEmail)) {
    throw new HttpsError('invalid-argument', 'A valid Gmail address is required.');
  }

  const db = getDb();
  const requestSnap = await db
    .collection('registrationRequests')
    .where('normalizedEmail', '==', normalizedEmail)
    .where('consumedAt', '==', null)
    .limit(1)
    .get();

  if (requestSnap.empty) {
    throw new HttpsError('permission-denied', 'Registration request not found.');
  }

  const requestDoc = requestSnap.docs[0];
  const request = requestDoc.data() as RegistrationRequest;
  const userRef = db.collection('users').doc(uid);
  const phoneRef = db.collection('phoneIndexes').doc(request.normalizedPhone);

  await db.runTransaction(async (tx) => {
    const phoneSnap = await tx.get(phoneRef);
    if (phoneSnap.exists) {
      throw new HttpsError('already-exists', 'Phone number is already in use.');
    }
    const existingUser = await tx.get(userRef);
    if (existingUser.exists) {
      return;
    }

    const profile: UserProfile = {
      uid,
      name: request.name,
      phone: request.phone,
      email: request.normalizedEmail,
      createdAt: new Date().toISOString(),
    };

    tx.set(userRef, profile);
    tx.set(phoneRef, { uid, phone: request.normalizedPhone, createdAt: profile.createdAt });
    tx.update(requestDoc.ref, { consumedAt: profile.createdAt, uid });
  });
};

export const assertUserProfileExists = async (uid: string): Promise<void> => {
  const db = getDb();
  const userSnap = await db.collection('users').doc(uid).get();
  if (!userSnap.exists) {
    throw new HttpsError('permission-denied', 'User profile not found.');
  }
};
