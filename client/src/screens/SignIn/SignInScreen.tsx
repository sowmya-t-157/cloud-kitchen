import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { AuthLayout } from '../../components/AuthLayout';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authContent } from '../../constants/authContent';
import { SignInErrors, SignInFormState } from '../../types/auth.types';
import { validateEmail, validateRequired } from '../../utils/validation';
import { styles } from './SignInScreen.styles';

type SignInScreenProps = {
  onGoToSignUp: () => void;
};

const initialForm: SignInFormState = {
  email: '',
  password: '',
  showPassword: false,
};

const initialErrors: SignInErrors = {
  email: '',
  password: '',
  form: '',
};

export const SignInScreen = ({ onGoToSignUp }: SignInScreenProps) => {
  const [form, setForm] = useState<SignInFormState>(initialForm);
  const [errors, setErrors] = useState<SignInErrors>(initialErrors);

  const handleChange = (field: keyof SignInFormState, value: string | boolean): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'email' || field === 'password') {
      setErrors((prev) => ({ ...prev, [field]: '', form: '' }));
    }
  };

  const handleSubmit = (): void => {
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
      <PrimaryButton label={authContent.signIn.submit} onPress={handleSubmit} testID="sign-in-submit" />
      <View style={styles.linkRow}>
        <Text style={styles.linkText}>{authContent.signIn.noAccount} </Text>
        <Pressable accessibilityRole="button" onPress={onGoToSignUp} testID="sign-in-to-sign-up">
          <Text style={styles.linkAction}>{authContent.signIn.signUpLink}</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
};
