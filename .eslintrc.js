module.exports = {
  extends: 'expo',
  ignorePatterns: ['node_modules/', 'dist/', '.expo/', 'scripts/'],
  rules: {
    // expo-audio's AudioPlayer is intentionally mutable (volume, loop, replace).
    'react-hooks/immutability': 'off',
  },
};
