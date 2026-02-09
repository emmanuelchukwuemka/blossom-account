const { getDefaultConfig } = require('expo/metro-config');

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  const { transformer, resolver } = config;

  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  };
  config.resolver = {
    ...resolver,
    assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),
    sourceExts: [...resolver.sourceExts, 'svg'],
    // Add alias for react-native-agora to use web fallback on web platform
    alias: {
      'react-native-agora': './bloomzonlive/utils/agora-web-fallback.ts',
    },
    // Block native-only modules from being bundled on web
    blockList: [
      // Block native-only modules that cause issues on web
      /node_modules[\/\\]react-native-agora[\/\\].*$/,
      /node_modules[\/\\]react-native[\/\\]Libraries[\/\\]Utilities[\/\\]codegenNativeComponent\.js$/,
      /node_modules[\/\\]react-native[\/\\]Libraries[\/\\]Utilities[\/\\]codegenNativeCommands\.js$/,
      /node_modules[\/\\]react-native-maps[\/\\].*$/,
      // Block react-native-agora completely on web
      /react-native-agora$/,
      /react-native-agora\/.*$/,
    ],
  };

  return config;
})();
