import tseslint from 'typescript-eslint'
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['**/dist/**', '**/.turbo/**', 'test-results/**', 'playwright-report/**']),
  { files: ['**/*.{js,mjs}'], extends: [js.configs.recommended] },
  { files: ['**/*.{ts,tsx}'], extends: [js.configs.recommended, tseslint.configs.recommended] },
  {
    files: ['apps/web/src/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'error' },
  },
  {
    files: ['packages/*/src/**/*.ts'],
    languageOptions: { parser: tseslint.parser },
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(?!\\.{1,2}/|@morfus/(?:shared-types|game-data)$)',
              caseSensitive: true,
              message: 'Domain code can import local modules, shared types, and game data.',
            },
            {
              group: ['**/apps/**', '**/node_modules/**', '**/packages/**', '**/dist/**'],
              message: 'Use public workspace exports to cross a package boundary.',
            },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'ImportExpression, TSImportType, TSExternalModuleReference, CallExpression[callee.name="require"]',
          message: 'Use static ESM imports in domain source so dependencies can be checked.',
        },
      ],
      'no-restricted-globals': ['error', 'Date', 'performance'],
      'no-restricted-properties': [
        'error',
        {
          object: 'Math',
          property: 'random',
          message: 'Combat randomness must come from an explicit seed.',
        },
      ],
    },
  },
])
