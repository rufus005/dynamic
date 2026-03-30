import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dynamic.store',
  appName: 'Dynamic Store',
  webDir: 'dist',
  server: {
    url: 'https://dynamic-livid-ten.vercel.app',
    cleartext: true
  }
};

export default config;