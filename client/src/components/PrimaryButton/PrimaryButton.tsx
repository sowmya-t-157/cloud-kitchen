import { Pressable, Text, ViewStyle } from 'react-native';
import { styles } from './PrimaryButton.styles';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
  testID?: string;
};

export const PrimaryButton = ({
  label,
  onPress,
  variant = 'primary',
  style,
  testID,
}: PrimaryButtonProps) => {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.label, isPrimary ? styles.primaryLabel : styles.secondaryLabel]}>
        {label}
      </Text>
    </Pressable>
  );
};
