import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authContent } from '../../constants/authContent';
import { styles } from './SplashScreen.styles';

type SplashScreenProps = {
  onSignIn: () => void;
  onSignUp: () => void;
};

export const SplashScreen = ({ onSignIn, onSignUp }: SplashScreenProps) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{authContent.brand.shortName}</Text>
          </View>
          <Text style={styles.brand}>{authContent.splash.title}</Text>
          <Text style={styles.tagline}>{authContent.splash.subtitle}</Text>
        </View>
        <View style={styles.actions}>
          <PrimaryButton label={authContent.splash.signInCta} onPress={onSignIn} testID="splash-sign-in" />
          <PrimaryButton
            label={authContent.splash.signUpCta}
            onPress={onSignUp}
            variant="secondary"
            style={styles.secondaryAction}
            testID="splash-sign-up"
          />
          <Text style={styles.footer}>{authContent.splash.footer}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
