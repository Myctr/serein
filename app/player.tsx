import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  View,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radius, spacing } from '../constants/theme';
import { useI18n } from '../state/I18nProvider';
import { usePlayer } from '../state/PlayerProvider';
import { useTheme } from '../state/ThemeProvider';
import { formatTime } from '../utils/audio';
import { AppText } from '../components/AppText';
import { TimerSheet } from '../components/TimerSheet';

export default function PlayerScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useI18n();
  const { width } = useWindowDimensions();
  const {
    selectedSound,
    isPlaying,
    togglePlayPause,
    activeTimer,
    remainingTime,
    setTimer,
    volume,
    setVolume,
    fadeOut,
    setFadeOut,
    isFavorite,
    toggleFavorite,
  } = usePlayer();
  const [timerOpen, setTimerOpen] = useState(false);

  const favorite = isFavorite(selectedSound.id);
  const maxWidth = width >= 1024 ? 560 : 480;

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.root, { backgroundColor: colors.background }]}
    >
      <View
        pointerEvents="none"
        style={[
          styles.glow,
          styles.glowTop,
          { backgroundColor: selectedSound.accent },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.glow,
          styles.glowBottom,
          { backgroundColor: selectedSound.accent },
        ]}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.content, { maxWidth }]}>
          <View style={styles.topBar}>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel={t('back')}
              style={[styles.iconButton, { backgroundColor: colors.surface }]}
            >
              <Ionicons name="chevron-back" size={24} color={colors.text} />
            </Pressable>
            <AppText variant="caption" tone="muted">
              {t('now-playing')}
            </AppText>
            <Pressable
              onPress={() => toggleFavorite(selectedSound.id)}
              accessibilityRole="button"
              accessibilityLabel={
                favorite ? t('remove-from-favorites') : t('add-to-favorites')
              }
              style={[styles.iconButton, { backgroundColor: colors.surface }]}
            >
              <Ionicons
                name={favorite ? 'heart' : 'heart-outline'}
                size={22}
                color={favorite ? colors.accent : colors.text}
              />
            </Pressable>
          </View>

          <View style={styles.hero}>
            <View
              style={[
                styles.artwork,
                {
                  backgroundColor: `${selectedSound.accent}20`,
                  borderColor: `${selectedSound.accent}55`,
                },
              ]}
            >
              <Ionicons
                name={selectedSound.icon}
                size={72}
                color={selectedSound.accent}
              />
            </View>
            <AppText variant="display" style={styles.title} numberOfLines={2}>
              {t(selectedSound.nameKey)}
            </AppText>
            <AppText variant="body" tone="muted" style={styles.description}>
              {t(selectedSound.descriptionKey)}
            </AppText>
            <View style={styles.chips}>
              {selectedSound.useCaseKeys.map((key) => (
                <View
                  key={key}
                  style={[
                    styles.chip,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                  ]}
                >
                  <AppText variant="caption" tone="muted">
                    {t(key)}
                  </AppText>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.controls}>
            <Pressable
              onPress={() => togglePlayPause().catch(() => undefined)}
              accessibilityRole="button"
              accessibilityLabel={isPlaying ? t('pause') : t('play')}
              style={[styles.playButton, { backgroundColor: colors.accent }]}
            >
              <Ionicons
                name={isPlaying ? 'pause' : 'play'}
                size={38}
                color={colors.onAccent}
                style={isPlaying ? undefined : styles.playIcon}
              />
            </Pressable>
            <Pressable
              onPress={() => setTimerOpen(true)}
              accessibilityRole="button"
              accessibilityLabel={
                activeTimer
                  ? `${t('timer')} · ${formatTime(remainingTime)}`
                  : t('timer-off')
              }
              style={[
                styles.timerButton,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Ionicons
                name="timer-outline"
                size={20}
                color={activeTimer ? colors.accent : colors.textMuted}
              />
              <AppText
                variant="bodyStrong"
                tone={activeTimer ? 'accent' : 'default'}
              >
                {activeTimer
                  ? `${t('timer')} · ${formatTime(remainingTime)}`
                  : t('timer-off')}
              </AppText>
            </Pressable>
          </View>

          <View
            style={[
              styles.panel,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.controlRow}>
              <Ionicons name="volume-low-outline" size={20} color={colors.textMuted} />
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={1}
                step={0.01}
                value={volume}
                onValueChange={setVolume}
                minimumTrackTintColor={colors.accent}
                maximumTrackTintColor={colors.border}
                thumbTintColor={colors.accent}
                accessibilityLabel={t('volume')}
              />
              <Ionicons name="volume-high-outline" size={20} color={colors.textMuted} />
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.controlRow}>
              <Ionicons name="moon-outline" size={20} color={colors.textMuted} />
              <View style={styles.fadeCopy}>
                <AppText variant="bodyStrong">{t('fade-out')}</AppText>
                <AppText variant="caption" tone="muted">
                  {t('fade-out-description')}
                </AppText>
              </View>
              <Switch
                value={fadeOut}
                onValueChange={setFadeOut}
                trackColor={{ false: colors.border, true: colors.accent }}
                thumbColor={colors.surface}
                accessibilityLabel={t('fade-out')}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      <TimerSheet
        visible={timerOpen}
        activeTimer={activeTimer}
        onClose={() => setTimerOpen(false)}
        onSelect={setTimer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  glow: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    opacity: 0.14,
  },
  glowTop: {
    top: -110,
    right: -90,
  },
  glowBottom: {
    bottom: 40,
    left: -120,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['3xl'],
  },
  content: {
    width: '100%',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    alignItems: 'center',
    marginTop: spacing['2xl'],
    gap: spacing.md,
  },
  artwork: {
    width: 168,
    height: 168,
    borderRadius: 48,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  controls: {
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing['2xl'],
    marginBottom: spacing.xl,
  },
  playButton: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  playIcon: {
    marginLeft: 5,
  },
  timerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  panel: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  slider: {
    flex: 1,
    height: 40,
  },
  fadeCopy: {
    flex: 1,
    gap: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
});
