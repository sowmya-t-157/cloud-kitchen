import { AuthLayout } from '../../components/AuthLayout';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authContent } from '../../constants/authContent';

type AuthenticatedScreenProps = {
  onSignOut: () => void;
};

export const AuthenticatedScreen = ({ onSignOut }: AuthenticatedScreenProps) => {
  return (
    <AuthLayout title={authContent.auth.title} subtitle={authContent.auth.subtitle}>
      <PrimaryButton
        label={authContent.auth.signOut}
        onPress={onSignOut}
        variant="secondary"
        testID="sign-out"
      />
    </AuthLayout>
  );
};
