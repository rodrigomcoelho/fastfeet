module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
  ],
  plugins: [
    'module:react-native-dotenv',
    [
      'babel-plugin-root-import',
      {
        rootPathSuffix: 'src',
      },
    ],
  ],
  overrides: [
    {
      // axios 1.x ships for-of / for-await that this React Native toolchain cannot compile as is
      test: /node_modules[\\/]axios[\\/]/,
      plugins: [
        '@babel/plugin-transform-async-generator-functions',
        '@babel/plugin-transform-for-of',
      ],
    },
  ],
};
