import { Auth, getAuth, initializeAuth } from 'firebase/auth';
// @ts-ignore - RN-only export used for native persistence.
import { getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { getFirebaseApp } from './app';

let auth: Auth | undefined;

export const getFirebaseAuth = (): Auth => {
  if (auth) {
    return auth;
  }

  const app = getFirebaseApp();
  if (Platform.OS === 'web') {
    auth = getAuth(app);
    return auth;
  }

  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  } catch {
    auth = getAuth(app);
  }
  return auth;
};
