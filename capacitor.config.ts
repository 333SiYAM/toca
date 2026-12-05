import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.toca.travel.bangladesh',
  appName: 'TOCA Travel Bangladesh',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchShowDuration: 1800,
      launchAutoHide: true,
      backgroundColor: '#F8F6F0',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: 'Light',
      backgroundColor: '#F8F6F0',
      overlaysWebView: false,
    },
  },
  android: {
    // Prevents mixed content warnings
    allowMixedContent: false,
  },
};

export default config;
