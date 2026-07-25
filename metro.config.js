module.exports = {
  // ... other configurations ...
  resolver: {
    extraNodeModules: {
      'react-native-worklets': path.resolve(__dirname, 'node_modules/react-native-worklets'),
    },
  },
  transformer: {
    getTransformOptions: () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: false,
      },
    }),
    babelTransformerPath: require.resolve('react-native-reanimated/babelTransformer'),
  },
};
