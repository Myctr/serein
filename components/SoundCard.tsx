import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { SoundDefinition } from '../constants/sounds';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../state/ThemeProvider';
import { useI18n } from '../state/I18nProvider';
import { AppText } from './AppText';

export interface SoundCardProps {
  sound: SoundDefinition;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
  variant?: 'featured' | 'list';
  isActive?: boolean;
}

export function SoundCard({
  sound,
  isFavorite,
  onPress,
  onToggleFavorite,
  variant = 'list',
  isActive = false,
}: SoundCardProps) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const favoriteLabel = isFavorite
    ? t('remove-from-favorites')
    : t('add-to-favorites');

  if (variant === 'featured') {
    return (
      <View
        style={[
          styles.featured,
          {
            backgroundColor: colors.surface,
            borderColor: isActive ? colors.accent : colors.border,
          },
        ]}
      >
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={`${t(sound.nameKey)}, ${t(sound.useCaseKeys[0])}`}
          style={({ pressed }) => [
            styles.featuredMain,
            { opacity: pressed ? 0.92 : 1 },
          ]}
        >
          <View
            style={[
              styles.featuredIcon,
              { backgroundColor: `${sound.accent}22` },
            ]}
          >
            <Ionicons name={sound.icon} size={26} color={sound.accent} />
          </View>
          <View style={styles.featuredCopy}>
            <AppText variant="subheading" numberOfLines={1}>
              {t(sound.nameKey)}
            </AppText>
            <AppText variant="caption" tone="muted" numberOfLines={1}>
              {t(sound.useCaseKeys[0])}
            </AppText>
          </View>
          {isActive ? (
            <View
              style={[styles.activeDot, { backgroundColor: colors.accent }]}
            />
          ) : null}
        </Pressable>
        <Pressable
          onPress={onToggleFavorite}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={favoriteLabel}
          style={styles.favoriteButton}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? colors.accent : colors.textMuted}
          />
        </Pressable>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: colors.surface,
          borderColor: isActive ? colors.accent : colors.border,
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${t(sound.nameKey)}, ${sound.useCaseKeys
          .slice(0, 2)
          .map((key) => t(key))
          .join(' · ')}`}
        style={({ pressed }) => [
          styles.rowMain,
          { opacity: pressed ? 0.92 : 1 },
        ]}
      >
        <View
          style={[styles.rowIcon, { backgroundColor: `${sound.accent}22` }]}
        >
          <Ionicons name={sound.icon} size={24} color={sound.accent} />
        </View>
        <View style={styles.rowCopy}>
          <AppText variant="bodyStrong" numberOfLines={1}>
            {t(sound.nameKey)}
          </AppText>
          <AppText variant="caption" tone="muted" numberOfLines={1}>
            {sound.useCaseKeys
              .slice(0, 2)
              .map((key) => t(key))
              .join(' · ')}
          </AppText>
        </View>
        <View style={styles.favoriteSpacer} />
        <Ionicons name="chevron-forward" size={18} color={colors.textSubtle} />
      </Pressable>
      <Pressable
        onPress={onToggleFavorite}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={favoriteLabel}
        style={styles.rowFavorite}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={22}
          color={isFavorite ? colors.accent : colors.textMuted}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  featured: {
    width: 210,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  featuredMain: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  featuredIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  featuredCopy: {
    gap: 2,
  },
  activeDot: {
    position: 'absolute',
    bottom: spacing.md,
    right: spacing.md,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  row: {
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  rowMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  rowIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowCopy: {
    flex: 1,
    gap: 2,
  },
  favoriteSpacer: {
    width: 36,
    height: 36,
  },
  rowFavorite: {
    position: 'absolute',
    right: spacing.md + 30,
    top: '50%',
    marginTop: -18,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});
