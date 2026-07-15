// Import ESLint JS rules configuration preset
import js from '@eslint/js'
// Import global variables list (e.g. browser environment globals)
import globals from 'globals'
// Import ruleset for checking React Hooks usage
import reactHooks from 'eslint-plugin-react-hooks'
// Import ruleset for enforcing hot module reloading refresh practices
import reactRefresh from 'eslint-plugin-react-refresh'
// Import config helper definitions
import { defineConfig, globalIgnores } from 'eslint/config'

// Export ESLint configuration array
export default defineConfig([
  // Tell ESLint to skip processing the production output bundle directory
  globalIgnores(['dist']),
  {
    // Apply ruleset to JavaScript and JSX source files
    files: ['**/*.{js,jsx}'],
    // Extend preset rulesets for vanilla JS, React hooks, and Vite environments
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      // Define environmental globals for browsers (like window, document)
      globals: globals.browser,
      // Parse JSX tokens inside JavaScript file contents
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
