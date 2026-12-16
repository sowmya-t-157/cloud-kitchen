import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native';
import { theme } from '../../theme';
import { styles } from './FormField.styles';

type FormFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  showToggle?: boolean;
  onToggleSecure?: () => void;
  toggleLabel?: string;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoCorrect?: boolean;
  testID?: string;
};

export const FormField = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry,
  showToggle,
  onToggleSecure,
  toggleLabel,
  keyboardType,
  autoCapitalize = 'none',
  autoCorrect = false,
  testID,
}: FormFieldProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, error ? styles.inputRowError : null]}>
        <TextInput
          testID={testID}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          style={styles.input}
          selectionColor={theme.colors.primaryDark}
          underlineColorAndroid={theme.colors.surface}
        />
        {showToggle && onToggleSecure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={toggleLabel}
            onPress={onToggleSecure}
            style={styles.toggle}
            testID={testID ? `${testID}-toggle` : undefined}
            hitSlop={8}
          >
            <MaterialCommunityIcons
              name={secureTextEntry ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};
