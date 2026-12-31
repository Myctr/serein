import React from 'react';
import { Text, type TextProps } from 'react-native';
import { typography } from '../constants/theme';
import { useTheme } from '../state/ThemeProvider';

export type AppTextVariant =
  | 'display'
  | 'title'
  | 'heading'
  | 'subheading'
  | 'body'
  | 'bodyStrong'
  | 'caption';

export interface AppTextProps extends TextProps {
  variant?: AppTextVariant;
  tone?: 'default' | 'muted' | 'subtle' | 'accent' | 'danger';
}

const sizes: Record<AppTextVariant, number> = {
  display: 34,
  title: 28,
  heading: 21,
  subheading: 17,
  body: 15,
  bodyStrong: 15,
  caption: 12,
};

const families: Record<AppTextVariant, string> = {
  display: typography.display,
  title: typography.heading,
  heading: typography.heading,
  subheading: typography.subheading,
  body: typography.body,
  bodyStrong: typography.bodyStrong,
  caption: typography.caption,
};

export function AppText({
  variant = 'body',
  tone = 'default',
  style,
  ...rest
}: AppTextProps) {
  const { colors } = useTheme();
  const color =
    tone === 'muted'
      ? colors.textMuted
      : tone === 'subtle'
        ? colors.textSubtle
        : tone === 'accent'
          ? colors.accent
          : tone === 'danger'
            ? colors.danger
            : colors.text;
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: families[variant],
          fontSize: sizes[variant],
          color,
          lineHeight: Math.round(sizes[variant] * (variant === 'body' ? 1.5 : 1.25)),
        },
        style,
      ]}
    />
  );
}
