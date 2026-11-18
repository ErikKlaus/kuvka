// Bentuk satu perintah proyek beserta tujuannya.
export interface ProjectScript {
  command: string;
  description: string;
}

// Daftar perintah proyek dari CLAUDE.md bagian 14, hanya data.
export const PROJECT_SCRIPTS: readonly ProjectScript[] = [
  { command: 'npm install', description: 'Install dependencies' },
  { command: 'npx expo start --dev-client', description: 'Start the development server' },
  { command: 'npx expo run:android', description: 'Build and install a local development build' },
  { command: 'npm run lint', description: 'Run ESLint and Prettier check' },
  { command: 'npm run typecheck', description: 'Run tsc without emit' },
  { command: 'npm test', description: 'Run unit tests' },
  {
    command: 'npm run optimize-assets',
    description: 'Process images from assets_raw to assets_out',
  },
  {
    command: 'eas build --platform android --profile preview',
    description: 'Build an APK for testers',
  },
];
