const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const defaultConfig = getDefaultConfig(__dirname);
/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 * 
 */
const config = {
    resolver: {
        // Ye line Metro ko batati hai ke .android aur .ios extensions ko prioritize kare
        sourceExts: [...defaultConfig.resolver.sourceExts, 'android.js', 'ios.js', 'android.tsx', 'ios.tsx'],
        assetExts: [...defaultConfig.resolver.assetExts, 'android.png', 'ios.png'],
    },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
