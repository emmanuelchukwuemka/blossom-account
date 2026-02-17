const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  const { transformer, resolver } = config;

  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  };
  
  // Define the codegen polyfill path
  const codegenPolyfillPath = path.resolve(__dirname, 'metro-codegen-polyfill.js');

  // Custom resolver to handle codegenNativeComponent imports
  const originalResolveRequest = resolver.resolveRequest;

  config.resolver = {
    ...resolver,
    assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),
    sourceExts: [...resolver.sourceExts, 'svg'],
    // Add aliases for codegenNativeComponent - these must take precedence over react-native exports
    alias: {
      // Add aliases for codegenNativeComponent - these must take precedence over react-native exports
      'react-native/Libraries/Utilities/codegenNativeComponent': codegenPolyfillPath,
      'react-native/Libraries/Utilities/codegenNativeCommands': codegenPolyfillPath,
      // Handle relative imports within react-native
      '../../Utilities/codegenNativeComponent': codegenPolyfillPath,
      '../../Utilities/codegenNativeCommands': codegenPolyfillPath,
      '../Utilities/codegenNativeComponent': codegenPolyfillPath,
      '../Utilities/codegenNativeCommands': codegenPolyfillPath,
    },
    // Block native-only modules from being bundled on web
    blockList: [
      // Block react-native-maps on web
      /node_modules[\/\\]react-native-maps[\/\\].*$/,
    ],
    // Custom resolveRequest to intercept codegenNativeComponent imports
    resolveRequest: (context, moduleName, platform) => {
      // Handle codegenNativeComponent and codegenNativeCommands specifically
      // This handles both direct imports and relative imports from within react-native
      if (
        moduleName === 'react-native/Libraries/Utilities/codegenNativeComponent' ||
        moduleName === 'react-native/Libraries/Utilities/codegenNativeCommands' ||
        moduleName.endsWith('/Utilities/codegenNativeComponent') ||
        moduleName.endsWith('/Utilities/codegenNativeCommands') ||
        moduleName.includes('codegenNativeComponent') ||
        moduleName.includes('codegenNativeCommands')
      ) {
        return {
          filePath: codegenPolyfillPath,
          type: 'sourceFile',
        };
      }
      
      // For web platform, redirect react-native-agora to web fallback
      if (platform === 'web' && moduleName === 'react-native-agora') {
        return {
          filePath: path.resolve(__dirname, 'bloomzonlive/utils/agora-web-fallback.ts'),
          type: 'sourceFile',
        };
      }
      
      // Delegate to the default resolver for everything else
      if (originalResolveRequest) {
        return originalResolveRequest(context, moduleName, platform);
      }
      return context.resolveRequest(context, moduleName, platform);
    },
  };

  return config;
})();
