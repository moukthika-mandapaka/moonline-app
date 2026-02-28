module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['.'],
          alias: {
            '@store': './src/store',
            '@api': './src/api',
            '@components': './src/components',
            '@constants': './src/constants',
            '@tasks': './src/tasks',
            '@widget': './src/widget',
          },
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};