const expoConfig = require('eslint-config-expo/flat');
const prettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = [
  ...expoConfig,
  prettierRecommended,
  {
    ignores: [
      'expo-env.d.ts',
      'nativewind-env.d.ts',
      'src/types/database.ts',
      'supabase/functions/game-engine/**',
      'node_modules',
      '.expo',
      '.jest-cache',
      'dist',
      'assets',
      'docs',
      'coverage',
    ],
  },
  {
    // Aturan Kuvka: tanpa gaya inline, console.log, any, ts-ignore, dan impor relatif bertingkat
    files: ['**/*.{ts,tsx}'],
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['../../*', '../../../*'], message: 'Use an alias import.' }] },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='style'] > JSXExpressionContainer > ObjectExpression",
          message:
            'Inline styles are banned. Use Tailwind CSS className (NativeWind) or StyleSheet.create.',
        },
      ],
    },
  },
  {
    // Berkas uji boleh memakai impor relatif bertingkat ke fixture; _layout mengimpor global.css akar
    files: ['**/*.test.{ts,tsx}', 'eslint-fixtures/**', 'src/app/_layout.tsx'],
    rules: { 'no-restricted-imports': 'off' },
  },
];
