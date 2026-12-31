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

  if (variant === 'featured') {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={t(sound.nameKey)}
        style={({ pressed }) => [
          styles.featured,
          {
            backgroundColor: colors.surface,
            borderColor: isActive ? colors.accent : colors.border,
            opacity: pressed ? 0.92 : 1,
          },
        ]}
      >
        <View style={styles.featuredTop}>
          <View
            style={[
              styles.featuredIcon,
              { backgroundColor: `${sound.accent}22` },
            ]}
          >
            <Ionicons name={sound.icon} size={26} color={sound.accent} />
          </View>
          <Pressable
            onPress={onToggleFavorite}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite
                ? t('remove-from-favorites')
                : t('add-to-favorites')
            }
            style={styles.favoriteButton}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? colors.accent : colors.textMuted}
            />
          </Pressable>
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
    );
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t(sound.nameKey)}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: colors.surface,
          borderColor: isActive ? colors.accent : colors.border,
          opacity: pressed ? 0.92 : 1,
        },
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
      <Pressable
        onPress={onToggleFavorite}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? t('remove-from-favorites') : t('add-to-favorites')
        }
        style={styles.rowFavorite}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={22}
          color={isFavorite ? colors.accent : colors.textMuted}
        />
      </Pressable>
      <Ionicons name="chevron-forward" size={18} color={colors.textSubtle} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  featured: {
    width: 210,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  featuredTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  featuredIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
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
  rowFavorite: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
