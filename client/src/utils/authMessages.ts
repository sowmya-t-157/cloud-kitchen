import { authContent } from '../constants/authContent';
import { AuthErrorCode } from '../types/auth.types';

export const messageForAuthCode = (code: AuthErrorCode): string => {
  switch (code) {
    case 'emailInvalid':
      return authContent.validation.emailInvalid;
    case 'emailDuplicate':
      return authContent.validation.emailDuplicate;
    case 'phoneDuplicate':
      return authContent.validation.phoneDuplicate;
    case 'credentialsInvalid':
      return authContent.validation.credentialsInvalid;
    case 'emailNotVerified':
      return authContent.validation.emailNotVerified;
    case 'tooManyAttempts':
      return authContent.validation.tooManyAttempts;
    case 'storeUnavailable':
      return authContent.validation.storeUnavailable;
    case 'networkUnavailable':
      return authContent.validation.networkUnavailable;
    case 'verificationRequired':
      return authContent.validation.emailNotVerified;
  }
};
