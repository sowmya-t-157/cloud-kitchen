import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { AuthLayout } from '../../components/AuthLayout';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authContent } from '../../constants/authContent';
import { isAuthFailure } from '../../services/auth/authService';
import { AuthResult, SignInErrors, SignInFormState } from '../../types/auth.types';
import { messageForAuthCode } from '../../utils/authMessages';
import { validateEmail, validateRequired } from '../../utils/validation';
import { styles } from './SignInScreen.styles';

type SignInScreenProps = {
  onGoToSignUp: () => void;
  onSignIn?: (email: string, password: string) => Promise<AuthResult>;
  prefilledEmail?: string;
};

const createForm = (email = ''): SignInFormState => ({
  email,
  password: '',
  showPassword: false,
});

const initialErrors: SignInErrors = {
  email: '',
  password: '',
  form: '',
};

export const SignInScreen = ({ onGoToSignUp, onSignIn, prefilledEmail = '' }: SignInScreenProps) => {
  const [form, setForm] = useState<SignInFormState>(() => createForm(prefilledEmail));
  const [errors, setErrors] = useState<SignInErrors>(initialErrors);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (field: keyof SignInFormState, value: string | boolean): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'email' || field === 'password') {
      setErrors((prev) => ({ ...prev, [field]: '', form: '' }));
    }
  };

  const handleNavigation = (): void => {
    setForm(createForm());
    setErrors(initialErrors);
    onGoToSignUp();
  };

  const handleSubmit = async (): Promise<void> => {
    if (isProcessing) {
      return;
    }

    const nextErrors: SignInErrors = { ...initialErrors };

    if (!validateRequired(form.email)) {
      nextErrors.email = authContent.validation.emailRequired;
    } else if (!validateEmail(form.email)) {
      nextErrors.email = authContent.validation.emailInvalid;
    }
    if (!validateRequired(form.password)) {
      nextErrors.password = authContent.validation.passwordRequired;
    }

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean) || !onSignIn) {
      return;
    }

    setIsProcessing(true);
    try {
      const result = await onSignIn(form.email, form.password);
      if (!result.ok && result.code) {
        const code = result.code;
        setErrors((prev) => ({ ...prev, form: messageForAuthCode(code) }));
      }
    } catch (error) {
      const code = isAuthFailure(error) ? error.code : 'storeUnavailable';
      setErrors((prev) => ({ ...prev, form: messageForAuthCode(code) }));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AuthLayout title={authContent.signIn.title} subtitle={authContent.signIn.subtitle}>
      <FormField
        label={authContent.signIn.emailLabel}
        value={form.email}
        onChangeText={(value) => handleChange('email', value)}
        placeholder={authContent.signIn.emailPlaceholder}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        testID="sign-in-email"
      />
      <FormField
        label={authContent.signIn.passwordLabel}
        value={form.password}
        onChangeText={(value) => handleChange('password', value)}
        placeholder={authContent.signIn.passwordPlaceholder}
        error={errors.password}
        secureTextEntry={!form.showPassword}
        showToggle
        onToggleSecure={() => handleChange('showPassword', !form.showPassword)}
        toggleLabel={form.showPassword ? authContent.signIn.hidePassword : authContent.signIn.showPassword}
        testID="sign-in-password"
      />
      {errors.form ? (
        <Text testID="sign-in-form-error" style={styles.formError}>
          {errors.form}
        </Text>
      ) : null}
      {isProcessing ? (
        <Text testID="sign-in-processing" style={styles.processing}>
          {authContent.validation.processing}
        </Text>
      ) : null}
      <PrimaryButton label={authContent.signIn.submit} onPress={() => void handleSubmit()} testID="sign-in-submit" />
      <View style={styles.linkRow}>
        <Text style={styles.linkText}>{authContent.signIn.noAccount} </Text>
        <Pressable accessibilityRole="button" onPress={handleNavigation} testID="sign-in-to-sign-up">
          <Text style={styles.linkAction}>{authContent.signIn.signUpLink}</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
};
