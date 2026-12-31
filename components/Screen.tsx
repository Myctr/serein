import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../state/ThemeProvider';
import { spacing } from '../constants/theme';

export interface ScreenProps {
  children: React.ReactNode;
  footer?: React.ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}

export function Screen({
  children,
  footer,
  scroll = true,
  contentStyle,
}: ScreenProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const horizontalPadding = width >= 768 ? spacing['3xl'] : spacing.xl;
  const maxWidth = width >= 1024 ? 860 : 720;

  const body = (
    <View style={[styles.inner, { maxWidth }, contentStyle]}>{children}</View>
  );

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.root, { backgroundColor: colors.background }]}
    >
      {scroll ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: horizontalPadding },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {body}
        </ScrollView>
      ) : (
        <View
          style={[
            styles.staticContent,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          {body}
        </View>
      )}
      {footer ? (
        <View
          style={[
            styles.footer,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          {footer}
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingBottom: spacing['3xl'],
  },
  staticContent: {
    flex: 1,
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  inner: {
    width: '100%',
  },
  footer: {
    paddingBottom: spacing.sm,
  },
});
