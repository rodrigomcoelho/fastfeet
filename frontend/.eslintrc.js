module.exports = {
  env: {
    browser: true,
    es6: true,
  },
  extends: ['airbnb', 'prettier'],
  globals: {
    Atomics: 'readonly',
    SharedArrayBuffer: 'readonly',
    __DEV__: true,
  },
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  plugins: [
    'react',
    'prettier',
    'react-hooks',
    'import',
    'jsx-a11y'
  ],
  rules: {
    // rules added by newer eslint-config-airbnb that the existing code predates
    'react/function-component-definition': 'off',
    'react/jsx-no-bind': 'off',
    'react/require-default-props': 'off',
    'default-param-last': 'off',
    'react/jsx-no-useless-fragment': 'off',
    'prettier/prettier': 'error',
    'react/jsx-filename-extension': ['warn', { extensions: ['.jsx', '.js'] }],
    'import/prefer-default-export': 'off',
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'react/jsx-one-expression-per-line': 'off',
    'global-require': 'off',
    'react-native/no-raw-text': 'off',
    'no-console': ['error', { allow: ['tron', 'info'] }],
    'no-param-reassign': 'off',
    'no-underscore-dangle': 'off',
    camelcase: 'off',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'react/jsx-props-no-spreading': 'off',
    'jsx-a11y/label-has-associated-control': [ 2, {
      'labelComponents': ['CustomInputLabel'],
      'labelAttributes': ['label'],
      'controlComponents': ['CustomInput'],
      'depth': 3,
    }],
  },
  settings: {
    'import/resolver': {
      alias: { map: [['~', './src']], extensions: ['.js', '.jsx'] },
    },
  },
};
