import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// ESLint's no-undef does not visit JSX tag names. A missing icon in a
// conditional render can otherwise crash only after the learner acts.
const jsxBindings = {
  rules: {
    'defined-tag': {
      create(context) {
        return {
          JSXOpeningElement(node) {
            let tag = node.name
            if (tag.type === 'JSXIdentifier' && /^[a-z]/.test(tag.name)) return
            while (tag.type === 'JSXMemberExpression') tag = tag.object
            if (tag.type !== 'JSXIdentifier' || tag.name === 'this') return
            if (!context.sourceCode.markVariableAsUsed(tag.name, tag)) {
              context.report({ node: tag, message: `JSX tag '${tag.name}' has no binding.` })
            }
          },
        }
      },
    },
  },
}

export default defineConfig([
  globalIgnores([
    'dist',
    'dev-dist',
    'coverage',
    'test-results',
    'public',
    '*.config.js',
    '.github'
  ]),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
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
    plugins: { jsx: jsxBindings },
    rules: {
      'jsx/defined-tag': 'error',
      'no-unused-vars': ['warn', { varsIgnorePattern: '^[A-Z_]' }],
      'no-undef': 'warn',
      'no-use-before-define': 'warn',
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/rules-of-hooks': 'warn',
      'no-useless-escape': 'warn',
      'react-refresh/only-export-components': 'warn'
    },
  },
])
