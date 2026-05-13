import { defineConfig } from 'vite-plus'

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
      reportUnusedDisableDirectives: 'warn',
    },
    plugins: ['unicorn', 'eslint', 'typescript', 'oxc', 'import', 'promise'],
    env: {
      builtin: true,
      es2026: true,
      browser: true,
    },
    categories: {
      correctness: 'deny',
      suspicious: 'warn',
    },
    settings: {
      react: {
        formComponents: [],
        linkComponents: ['Link'],
        version: '19.2',
      },
      vitest: {
        typecheck: true,
      },
    },
    rules: {
      curly: ['warn', 'multi'],
      'arrow-body-style': ['warn', 'as-needed'],
      'no-shadow': 0,
      'no-useless-rename': 'warn',
      'no-var': 'deny',
      'no-unused-vars': [
        'warn',
        {
          args: 'after-used',
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],

      'oxc/branches-sharing-code': 'error',
      'oxc/no-barrel-file': 'error',

      'import/export': 'deny',
      'import/no-duplicates': 'warn',
      'import/no-empty-named-blocks': 'warn',
      'import/no-cycle': 'deny',
      'import/no-named-default': 'warn',
      'import/namespace': 0,
      'import/named': 0,
      'import/default': 0,
      'import/no-named-as-default-member': 0,
      'import/no-named-as-default': 0,
      'import/no-unassigned-import': [
        'warn',
        {
          allow: [
            '**/*.css',
            'react',
            'temporal-polyfill/global',
            'vite-plus/test/browser/context',
          ],
        },
      ],

      'typescript/no-explicit-any': 'warn',
      'typescript/no-unnecessary-type-constraint': 'warn',
      'typescript/no-redundant-type-constituents': 'warn',
      'typescript/no-useless-empty-export': 'warn',
      'typescript/no-unsafe-type-assertion': 0,
      'typescript/no-extra-non-null-assertion': 'deny',
      'typescript/no-non-null-asserted-optional-chain': 'deny',
      'typescript/prefer-as-const': 'warn',
      'typescript/no-duplicate-enum-values': 'deny',
      'typescript/triple-slash-reference': 'deny',
      'typescript/no-misused-new': 'deny',
      'typescript/no-this-alias': 'warn',
      'typescript/no-unsafe-declaration-merging': 'deny',
      'typescript/await-thenable': 'deny',
      'typescript/no-floating-promises': 'deny',
      'typescript/no-for-in-array': 'deny',
      'typescript/no-implied-eval': 'deny',
      'typescript/no-base-to-string': 'warn',
      'typescript/restrict-template-expressions': 'warn',
      'typescript/unbound-method': 'warn',

      'unicorn/no-array-for-each': 'warn',
      'unicorn/prefer-array-find': 'warn',

      'promise/param-names': 'deny',
      'promise/no-new-statics': 'deny',
      'promise/valid-params': 'deny',
    },
  },
  fmt: {
    ignorePatterns: ['dist', 'node_modules', 'pnpm-lock.yaml', 'assets'],
    semi: false,
    singleQuote: true,
    sortPackageJson: true,
    sortImports: {
      partitionByComment: true,
      internalPattern: ['@/', '#/'],
    },
  },
})
