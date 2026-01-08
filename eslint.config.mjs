import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default tseslint.config(
    js.configs.recommended,
    ...tseslint.configs.recommended,
    prettierRecommended,
    {
        rules: {
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }]
        },
        ignores: ['node_modules/', 'dist/', 'test-results/', 'playwright-report/', '.env']
    }
);
