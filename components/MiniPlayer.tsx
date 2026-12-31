import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../state/ThemeProvider';
import { useI18n } from '../state/I18nProvider';
import { usePlayer } from '../state/PlayerProvider';
import { formatTime } from '../utils/audio';
import { AppText } from './AppText';

export function MiniPlayer() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useI18n();
  const {
    selectedSound,
    isPlaying,
    togglePlayPause,
    activeTimer,
    remainingTime,
  } = usePlayer();
  const statusLabel = activeTimer
    ? `${t('timer')} · ${formatTime(remainingTime)}`
    : t('now-playing');

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surfaceElevated,
          borderColor: colors.border,
          shadowColor: colors.shadow,
        },
      ]}
    >
      <Pressable
        onPress={() => router.push('/player')}
        accessibilityRole="button"
        accessibilityLabel={`${t(selectedSound.nameKey)}, ${statusLabel}`}
        style={({ pressed }) => [
          styles.main,
          { opacity: pressed ? 0.94 : 1 },
        ]}
      >
        <View
          style={[
            styles.icon,
            { backgroundColor: `${selectedSound.accent}22` },
          ]}
        >
          <Ionicons
            name={selectedSound.icon}
            size={22}
            color={selectedSound.accent}
          />
        </View>
        <View style={styles.copy}>
          <AppText variant="bodyStrong" numberOfLines={1}>
            {t(selectedSound.nameKey)}
          </AppText>
          <AppText variant="caption" tone="muted" numberOfLines={1}>
            {statusLabel}
          </AppText>
        </View>
      </Pressable>
      <Pressable
        onPress={() => togglePlayPause().catch(() => undefined)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={isPlaying ? t('pause') : t('play')}
        style={[styles.playButton, { backgroundColor: colors.accent }]}
      >
        <Ionicons
          name={isPlaying ? 'pause' : 'play'}
          size={20}
          color={colors.onAccent}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.xl,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    gap: 1,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
});
