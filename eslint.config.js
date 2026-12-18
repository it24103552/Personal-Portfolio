// eslint.config.js
// ESLint v9 Flat Config — the new standard format
//
// WHY flat config instead of .eslintrc?
// ESLint v9 deprecated .eslintrc. Flat config is explicit about which rules
// apply to which files, composable via arrays, and natively TypeScript-aware.

import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  // ─── Global ignores ───────────────────────────────────────
  {
    ignores: ['dist/**', 'node_modules/**', 'public/**', '*.config.js', '*.config.ts'],
  },

  // ─── Base JavaScript rules ────────────────────────────────
  // WHY: Catches common JS bugs (no-undef, no-unused-vars, etc.)
  js.configs.recommended,

  // ─── TypeScript rules (type-checked) ──────────────────────
  // WHY: Uses the TypeScript compiler itself to catch type-level bugs.
  // More powerful than syntax-only TS linting.
  ...tseslint.configs.recommendedTypeChecked,

  // ─── TypeScript parser + project config ───────────────────
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.browser, // window, document, localStorage, etc.
        ...globals.es2022,  // Promise, Map, Set, etc.
      },
    },
  },

  // ─── React rules ──────────────────────────────────────────
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // React Hooks rules — enforce Rules of Hooks
      // WHY: Prevents subtle bugs from calling hooks conditionally
      ...reactHooks.configs.recommended.rules,

      // React Refresh — safe HMR with Vite
      // WHY: Warns when a file exports non-components, which breaks HMR
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // TypeScript strictness
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',

      // Code quality
      // WHY no-console: Prevents debug logs leaking into production builds
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: ['error', 'always'],
    },
  },

  // ─── Prettier ─────────────────────────────────────────────
  // WHY: Must be LAST — disables all ESLint style rules that
  // would conflict with Prettier's formatting decisions
  prettier,
);
