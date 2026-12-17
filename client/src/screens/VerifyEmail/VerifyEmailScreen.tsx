import { useState } from 'react';
import { Text, View } from 'react-native';
import { AuthLayout } from '../../components/AuthLayout';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authContent } from '../../constants/authContent';
import { AuthResult } from '../../types/auth.types';
import { messageForAuthCode } from '../../utils/authMessages';
import { styles } from './VerifyEmailScreen.styles';

type VerifyEmailScreenProps = {
  email: string;
  onCheckVerification: () => Promise<AuthResult>;
  onResend: () => Promise<AuthResult>;
  onSignOut: () => void;
};

export const VerifyEmailScreen = ({
  email,
  onCheckVerification,
  onResend,
  onSignOut,
}: VerifyEmailScreenProps) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const run = async (action: () => Promise<AuthResult>, successMessage = ''): Promise<void> => {
    if (isProcessing) {
      return;
    }
    setIsProcessing(true);
    setError('');
    setMessage('');
    try {
      const result = await action();
      if (result.ok) {
        setMessage(successMessage);
      } else if (result.code) {
        setError(messageForAuthCode(result.code));
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AuthLayout title={authContent.verifyEmail.title} subtitle={authContent.verifyEmail.subtitle}>
      <Text style={styles.email} testID="verify-email-address">
        {email}
      </Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {isProcessing ? <Text style={styles.processing}>{authContent.validation.processing}</Text> : null}
      <PrimaryButton
        label={authContent.verifyEmail.check}
        onPress={() => void run(onCheckVerification)}
        testID="verify-email-check"
      />
      <View style={styles.spacer} />
      <PrimaryButton
        label={authContent.verifyEmail.resend}
        onPress={() => void run(onResend, authContent.verifyEmail.sent)}
        variant="secondary"
        testID="verify-email-resend"
      />
      <View style={styles.spacer} />
      <PrimaryButton
        label={authContent.verifyEmail.signOut}
        onPress={onSignOut}
        variant="secondary"
        testID="verify-email-sign-out"
      />
    </AuthLayout>
  );
};
