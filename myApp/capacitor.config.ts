import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.companyreviews.app',
  appName: 'Company Reviews',
  webDir: 'www',
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      backgroundColor: '#3880ff',
    },
    Keyboard: {
      resizeOnFullScreen: true,
    },
  },
};

export default config;
