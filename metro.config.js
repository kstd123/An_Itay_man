const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Fix for project paths with spaces
config.watchFolders = [__dirname];
config.projectRoot = __dirname;

module.exports = withNativeWind(config, { input: "./src/styles/global.css" });

