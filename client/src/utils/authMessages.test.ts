import { authContent } from '../constants/authContent';
import { messageForAuthCode } from './authMessages';

describe('messageForAuthCode', () => {
  it('maps every auth error code to central copy', () => {
    expect(messageForAuthCode('emailInvalid')).toBe(authContent.validation.emailInvalid);
    expect(messageForAuthCode('emailDuplicate')).toBe(authContent.validation.emailDuplicate);
    expect(messageForAuthCode('phoneDuplicate')).toBe(authContent.validation.phoneDuplicate);
    expect(messageForAuthCode('credentialsInvalid')).toBe(authContent.validation.credentialsInvalid);
    expect(messageForAuthCode('emailNotVerified')).toBe(authContent.validation.emailNotVerified);
    expect(messageForAuthCode('tooManyAttempts')).toBe(authContent.validation.tooManyAttempts);
    expect(messageForAuthCode('storeUnavailable')).toBe(authContent.validation.storeUnavailable);
    expect(messageForAuthCode('networkUnavailable')).toBe(authContent.validation.networkUnavailable);
    expect(messageForAuthCode('verificationRequired')).toBe(authContent.validation.emailNotVerified);
  });
});
