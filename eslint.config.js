import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // Allow variables starting with _ or uppercase to be unused (test helpers, intentional skips).
      // Also allow `motion` from motion/react since motion.div usage is not detected as "usage"
      // by the static analysis but IS used as a JSX namespace (motion.div, motion.button etc.)
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^[A-Z_]|^motion$',
          argsIgnorePattern: '^[A-Z_]|^_',
        },
      ],
      // react-refresh warnings for files that mix component and non-component exports
      // are dev-only HMR hints, not runtime errors — downgrade to warn
      'react-refresh/only-export-components': 'warn',
    },
  },
])
