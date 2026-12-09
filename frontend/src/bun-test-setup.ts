import { mock } from 'bun:test';

enum AppTheme {
  LIGHT = 'light',
  DARK = 'dark',
}

mock.module('@app/app-theme', () => ({
  AppTheme,
  useAppTheme: () => AppTheme.LIGHT,
}));

mock.module('@app/environment', () => ({
  ENVIRONMENT: {
    isProduction: true,
    isDevelopment: false,
    isLocal: false,
    version: '1.0.0',
  },
}));
