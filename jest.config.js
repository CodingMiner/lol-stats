module.exports = {
  preset: 'react-native',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-native-async-storage|@react-navigation|zustand|styled-components|react-native-config|react-native-screens|react-native-safe-area-context|react-native-vector-icons)/)',
  ],
};
