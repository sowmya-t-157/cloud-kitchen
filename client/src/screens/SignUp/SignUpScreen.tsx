import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { AuthLayout } from '../../components/AuthLayout';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authContent } from '../../constants/authContent';
import { SignUpErrors, SignUpFormState } from '../../types/auth.types';
import {
  validateEmail,
  validatePasswordMatch,
  validatePhone,
  validateRequired,
} from '../../utils/validation';
import { styles } from './SignUpScreen.styles';

type SignUpScreenProps = {
  onGoToSignIn: () => void;
};

const initialForm: SignUpFormState = {
  name: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
  showPassword: false,
  showConfirmPassword: false,
};

const initialErrors: SignUpErrors = {
  name: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
  form: '',
};

export const SignUpScreen = ({ onGoToSignIn }: SignUpScreenProps) => {
  const [form, setForm] = useState<SignUpFormState>(initialForm);
  const [errors, setErrors] = useState<SignUpErrors>(initialErrors);

  const handleChange = (field: keyof SignUpFormState, value: string | boolean): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== 'showPassword' && field !== 'showConfirmPassword') {
      setErrors((prev) => ({ ...prev, [field]: '', form: '' }));
    }
  };

  const handleSubmit = (): void => {
    const nextErrors: SignUpErrors = { ...initialErrors };

    if (!validateRequired(form.name)) {
      nextErrors.name = authContent.validation.nameRequired;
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
    }
    if (!validateRequired(form.confirmPassword)) {
      nextErrors.confirmPassword = authContent.validation.confirmPasswordRequired;
    } else if (!validatePasswordMatch(form.password, form.confirmPassword)) {
      nextErrors.confirmPassword = authContent.validation.passwordMismatch;
    }

    setErrors(nextErrors);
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
      <PrimaryButton label={authContent.signUp.submit} onPress={handleSubmit} testID="sign-up-submit" />
      <View style={styles.linkRow}>
        <Text style={styles.linkText}>{authContent.signUp.hasAccount} </Text>
        <Pressable accessibilityRole="button" onPress={onGoToSignIn} testID="sign-up-to-sign-in">
          <Text style={styles.linkAction}>{authContent.signUp.signInLink}</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
};
