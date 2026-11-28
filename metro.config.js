const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
// .ogg / .pdf / .mp4 / .mp3 fayllarının asset kimi tanınmasını təmin edir
config.resolver.assetExts = Array.from(
  new Set([...config.resolver.assetExts, 'ogg', 'pdf', 'mp4', 'mp3'])
);

module.exports = config;
