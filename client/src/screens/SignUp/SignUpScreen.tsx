import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { AuthLayout } from '../../components/AuthLayout';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authContent } from '../../constants/authContent';
import { isAuthFailure } from '../../services/auth/authService';
import {
  AuthResult,
  RegistrationDetails,
  SignUpErrors,
  SignUpFormState,
} from '../../types/auth.types';
import { messageForAuthCode } from '../../utils/authMessages';
import {
  validateEmail,
  validateName,
  validatePasswordLength,
  validatePasswordMatch,
  validatePhone,
  validateRequired,
} from '../../utils/validation';
import { styles } from './SignUpScreen.styles';

type SignUpScreenProps = {
  onGoToSignIn: (email?: string) => void;
  onSignUp?: (details: RegistrationDetails) => Promise<AuthResult>;
  prefilledEmail?: string;
};

const createForm = (email = ''): SignUpFormState => ({
  name: '',
  phone: '',
  email,
  password: '',
  confirmPassword: '',
  showPassword: false,
  showConfirmPassword: false,
});

const initialErrors: SignUpErrors = {
  name: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
  form: '',
};

export const SignUpScreen = ({ onGoToSignIn, onSignUp, prefilledEmail = '' }: SignUpScreenProps) => {
  const [form, setForm] = useState<SignUpFormState>(() => createForm(prefilledEmail));
  const [errors, setErrors] = useState<SignUpErrors>(initialErrors);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (field: keyof SignUpFormState, value: string | boolean): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== 'showPassword' && field !== 'showConfirmPassword') {
      setErrors((prev) => ({ ...prev, [field]: '', form: '' }));
    }
  };

  const handleNavigation = (): void => {
    setForm(createForm());
    setErrors(initialErrors);
    onGoToSignIn();
  };

  const handleSubmit = async (): Promise<void> => {
    if (isProcessing) {
      return;
    }

    const nextErrors: SignUpErrors = { ...initialErrors };

    if (!validateRequired(form.name)) {
      nextErrors.name = authContent.validation.nameRequired;
    } else if (!validateName(form.name)) {
      nextErrors.name = authContent.validation.nameInvalid;
    }
    if (!validateRequired(form.phone)) {
      nextErrors.phone = authContent.validation.phoneRequired;
    } else if (!validatePhone(form.phone)) {
      nextErrors.phone = authContent.validation.phoneInvalid;
    }
    if (!validateRequired(form.email)) {
      nextErrors.email = authContent.validation.emailRequired;
    } else if (!validateEmail(form.email)) {
      nextErrors.email = authContent.validation.emailInvalid;
    }
    if (!validateRequired(form.password)) {
      nextErrors.password = authContent.validation.passwordRequired;
    } else if (!validatePasswordLength(form.password)) {
      nextErrors.password = authContent.validation.passwordTooShort;
    }
    if (!validateRequired(form.confirmPassword)) {
      nextErrors.confirmPassword = authContent.validation.confirmPasswordRequired;
    } else if (!validatePasswordMatch(form.password, form.confirmPassword)) {
      nextErrors.confirmPassword = authContent.validation.passwordMismatch;
    }

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean) || !onSignUp) {
      return;
    }

    setIsProcessing(true);
    try {
      const result = await onSignUp({
        name: form.name,
        phone: form.phone,
        email: form.email,
        password: form.password,
      });
      if (result.ok) {
        setForm(createForm());
        return;
      }
      if (result.code) {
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
    <AuthLayout title={authContent.signUp.title} subtitle={authContent.signUp.subtitle}>
      <FormField
        label={authContent.signUp.nameLabel}
        value={form.name}
        onChangeText={(value) => handleChange('name', value)}
        placeholder={authContent.signUp.namePlaceholder}
        error={errors.name}
        autoCapitalize="words"
        testID="sign-up-name"
      />
      <FormField
        label={authContent.signUp.phoneLabel}
        value={form.phone}
        onChangeText={(value) => handleChange('phone', value)}
        placeholder={authContent.signUp.phonePlaceholder}
        error={errors.phone}
        keyboardType="phone-pad"
        testID="sign-up-phone"
      />
      <FormField
        label={authContent.signUp.emailLabel}
        value={form.email}
        onChangeText={(value) => handleChange('email', value)}
        placeholder={authContent.signUp.emailPlaceholder}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        testID="sign-up-email"
      />
      <FormField
        label={authContent.signUp.passwordLabel}
        value={form.password}
        onChangeText={(value) => handleChange('password', value)}
        placeholder={authContent.signUp.passwordPlaceholder}
        error={errors.password}
        secureTextEntry={!form.showPassword}
        showToggle
        onToggleSecure={() => handleChange('showPassword', !form.showPassword)}
        toggleLabel={form.showPassword ? authContent.signUp.hidePassword : authContent.signUp.showPassword}
        testID="sign-up-password"
      />
      <FormField
        label={authContent.signUp.confirmPasswordLabel}
        value={form.confirmPassword}
        onChangeText={(value) => handleChange('confirmPassword', value)}
        placeholder={authContent.signUp.confirmPasswordPlaceholder}
        error={errors.confirmPassword}
        secureTextEntry={!form.showConfirmPassword}
        showToggle
        onToggleSecure={() => handleChange('showConfirmPassword', !form.showConfirmPassword)}
        toggleLabel={
          form.showConfirmPassword ? authContent.signUp.hidePassword : authContent.signUp.showPassword
        }
        testID="sign-up-confirm-password"
      />
      {errors.form ? (
        <Text testID="sign-up-form-error" style={styles.formError}>
          {errors.form}
        </Text>
      ) : null}
      {isProcessing ? (
        <Text testID="sign-up-processing" style={styles.processing}>
          {authContent.validation.processing}
        </Text>
      ) : null}
      <PrimaryButton
        label={authContent.signUp.submit}
        onPress={() => void handleSubmit()}
        testID="sign-up-submit"
      />
      <View style={styles.linkRow}>
        <Text style={styles.linkText}>{authContent.signUp.hasAccount} </Text>
        <Pressable accessibilityRole="button" onPress={handleNavigation} testID="sign-up-to-sign-in">
          <Text style={styles.linkAction}>{authContent.signUp.signInLink}</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
};
