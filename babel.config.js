module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          "@": "./src",
          "@components": "./src/components",
          "@screens": "./src/screens",
          "@assets": "./src/assets",
          "@utils": "./src/utils",
        },
      },
    ],
    ['@babel/plugin-transform-private-methods', { loose: true }],
    'react-native-worklets/plugin',
  ],
};
