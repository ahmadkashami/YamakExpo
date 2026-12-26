import type { ConfigContext } from 'expo/config';

/**
 * Preserve app.json settings while adding environment-backed Maps keys
 * and the Android Firebase file path. EAS supplies GOOGLE_SERVICES_JSON;
 * local development reuses the existing secure file outside the repository.
 */
const mapsPlugin = [
  'react-native-maps',
  {
    androidGoogleMapsApiKey: process.env.GOOGLE_MAPS_ANDROID_API_KEY,
    iosGoogleMapsApiKey: process.env.GOOGLE_MAPS_IOS_API_KEY,
  },
] as [string, { androidGoogleMapsApiKey?: string; iosGoogleMapsApiKey?: string }];

export default ({ config }: ConfigContext) => ({
  ...config,
  android: {
    ...config.android,
    googleServicesFile:
      process.env.GOOGLE_SERVICES_JSON ||
      'D:/AALYASSIN/SecureCredentials/YAMAK/Dev/Android/google-services.json',
  },
  plugins: [...(config.plugins ?? []), mapsPlugin],
});