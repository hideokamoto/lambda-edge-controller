import neostandard from 'neostandard'
import tseslint from 'typescript-eslint'

export default [
  {
    ignores: [
      'docs/',
      'examples/',
      'dist/',
      'node_modules/',
      '.huskyrc.js',
      'rollup.config.js',
      'commitlint.config.js'
    ]
  },
  ...neostandard({ ts: true }),
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json'
      }
    },
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'warn'
    }
  }
]
