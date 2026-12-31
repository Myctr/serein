import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SOUNDS } from '../../constants/sounds';
import { radius, spacing } from '../../constants/theme';
import { useI18n } from '../../state/I18nProvider';
import { usePlayer } from '../../state/PlayerProvider';
import { useTheme } from '../../state/ThemeProvider';
import { AppText } from '../../components/AppText';
import { MiniPlayer } from '../../components/MiniPlayer';
import { Screen } from '../../components/Screen';
import { SoundCard } from '../../components/SoundCard';

export default function FavoritesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useI18n();
  const {
    favorites,
    selectSound,
    toggleFavorite,
    isFavorite,
    selectedSound,
    isPlaying,
  } = usePlayer();

  const favoriteSounds = useMemo(
    () =>
      favorites
        .map((id) => SOUNDS.find((sound) => sound.id === id))
        .filter(Boolean) as typeof SOUNDS,
    [favorites],
  );

  return (
    <Screen footer={<MiniPlayer />}>
      <View style={styles.header}>
        <AppText variant="title">{t('favorites')}</AppText>
        <AppText variant="body" tone="muted">
          {favoriteSounds.length > 0 ? `${favoriteSounds.length}` : t('favorites-empty-body')}
        </AppText>
      </View>

      {favoriteSounds.length === 0 ? (
        <View
          style={[
            styles.empty,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.emptyIcon, { backgroundColor: colors.accentSoft }]}>
            <Ionicons name="heart-outline" size={32} color={colors.accent} />
          </View>
          <AppText variant="heading" style={styles.emptyTitle}>
            {t('favorites-empty-title')}
          </AppText>
          <AppText variant="body" tone="muted" style={styles.emptyBody}>
            {t('favorites-empty-body')}
          </AppText>
          <Pressable
            onPress={() => router.navigate('/')}
            accessibilityRole="button"
            style={[styles.button, { backgroundColor: colors.accent }]}
          >
            <AppText variant="bodyStrong" style={{ color: colors.onAccent }}>
              {t('browse-sounds')}
            </AppText>
          </Pressable>
        </View>
      ) : (
        <View style={styles.list}>
          {favoriteSounds.map((sound) => (
            <SoundCard
              key={sound.id}
              sound={sound}
              isFavorite={isFavorite(sound.id)}
              onPress={() => {
                selectSound(sound);
                router.push('/player');
              }}
              onToggleFavorite={() => toggleFavorite(sound.id)}
              isActive={isPlaying && selectedSound.id === sound.id}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
    marginBottom: spacing.xl,
  },
  list: {
    gap: spacing.sm,
  },
  empty: {
    borderWidth: 1,
    borderRadius: radius.lg,
    alignItems: 'center',
    padding: spacing['3xl'],
    gap: spacing.sm,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyBody: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  button: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
});
