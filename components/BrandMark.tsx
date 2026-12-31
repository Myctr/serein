import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../state/ThemeProvider';
import { radius } from '../constants/theme';

export function BrandMark({ size = 36 }: { size?: number }) {
  const { colors, scheme } = useTheme();
  const background = scheme === 'dark' ? '#142B3C' : '#0E2A3A';
  const bars = [0.38, 0.66, 1, 0.66, 0.38];
  return (
    <View
      style={[
        styles.mark,
        {
          width: size,
          height: size,
          borderRadius: size * 0.3,
          backgroundColor: background,
        },
      ]}
    >
      {bars.map((height, index) => (
        <View
          key={index}
          style={[
            styles.bar,
            {
              width: size * 0.085,
              height: size * 0.48 * height,
              borderRadius: size * 0.05,
              backgroundColor: index === 0 || index === 4 ? colors.mint : colors.mint,
              opacity: index === 0 || index === 4 ? 0.7 : 1,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    overflow: 'hidden',
    borderRadius: radius.md,
  },
  bar: {},
});
