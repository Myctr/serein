import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  CATEGORY_LABEL_KEYS,
  FEATURED_SOUND_IDS,
  SOUNDS,
  type SoundCategoryFilter,
  type SoundDefinition,
} from '../../constants/sounds';
import { radius, spacing } from '../../constants/theme';
import { useI18n } from '../../state/I18nProvider';
import { usePlayer } from '../../state/PlayerProvider';
import { useTheme } from '../../state/ThemeProvider';
import { AppText } from '../../components/AppText';
import { BrandMark } from '../../components/BrandMark';
import { MiniPlayer } from '../../components/MiniPlayer';
import { Screen } from '../../components/Screen';
import { SoundCard } from '../../components/SoundCard';

const CATEGORY_FILTERS: SoundCategoryFilter[] = [
  'all',
  'noise',
  'nature',
  'ambient',
];

export default function SoundsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useI18n();
  const {
    selectedSound,
    selectSound,
    favorites,
    toggleFavorite,
    isFavorite,
    isPlaying,
    recents,
  } = usePlayer();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SoundCategoryFilter>('all');

  const matches = (sound: SoundDefinition) => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return true;
    const haystack = [
      t(sound.nameKey),
      t(sound.descriptionKey),
      ...sound.useCaseKeys.map((key) => t(key)),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  };

  const filtered = useMemo(
    () =>
      SOUNDS.filter(
        (sound) =>
          (category === 'all' || sound.category === category) && matches(sound),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [category, query, t],
  );

  const featured = useMemo(
    () =>
      FEATURED_SOUND_IDS.map(
        (id) => SOUNDS.find((sound) => sound.id === id) as SoundDefinition,
      ).filter(
        (sound) =>
          (category === 'all' || sound.category === category) && matches(sound),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [category, query, t],
  );

  const recentSounds = useMemo(
    () =>
      recents
        .map((id) => SOUNDS.find((sound) => sound.id === id))
        .filter((sound): sound is SoundDefinition => Boolean(sound)),
    [recents],
  );

  const openSound = (sound: SoundDefinition) => {
    selectSound(sound);
    router.push('/player');
  };

  return (
    <Screen footer={<MiniPlayer />}>
      <View style={styles.header}>
        <BrandMark size={40} />
        <View style={styles.headerCopy}>
          <AppText variant="title">Duskfern</AppText>
          <AppText variant="caption" tone="muted">
            {t('about-body')}
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.search,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search" size={20} color={colors.textSubtle} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('search-placeholder')}
          placeholderTextColor={colors.textSubtle}
          style={[styles.searchInput, { color: colors.text }]}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel={t('search-placeholder')}
        />
        {query.length > 0 ? (
          <Pressable
            onPress={() => setQuery('')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t('close')}
          >
            <Ionicons name="close-circle" size={20} color={colors.textSubtle} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
        style={styles.chipScroll}
      >
        {CATEGORY_FILTERS.map((item) => {
          const selected = item === category;
          return (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={[
                styles.chip,
                {
                  backgroundColor: selected ? colors.accent : colors.surface,
                  borderColor: selected ? colors.accent : colors.border,
                },
              ]}
            >
              <AppText
                variant="bodyStrong"
                style={{ color: selected ? colors.onAccent : colors.text }}
              >
                {t(CATEGORY_LABEL_KEYS[item])}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>

      {featured.length > 0 ? (
        <View style={styles.section}>
          <AppText variant="heading">{t('featured')}</AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredRow}
          >
            {featured.map((sound) => (
              <SoundCard
                key={sound.id}
                sound={sound}
                variant="featured"
                isFavorite={isFavorite(sound.id)}
                onPress={() => openSound(sound)}
                onToggleFavorite={() => toggleFavorite(sound.id)}
                isActive={isPlaying && selectedSound.id === sound.id}
              />
            ))}
          </ScrollView>
        </View>
      ) : null}

      {recentSounds.length > 0 && !query && category === 'all' ? (
        <View style={styles.section}>
          <AppText variant="heading">{t('recently-played')}</AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recentRow}
          >
            {recentSounds.map((sound) => (
              <Pressable
                key={sound.id}
                onPress={() => openSound(sound)}
                accessibilityRole="button"
                accessibilityLabel={t(sound.nameKey)}
                style={[
                  styles.recentCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.recentIcon,
                    { backgroundColor: `${sound.accent}22` },
                  ]}
                >
                  <Ionicons name={sound.icon} size={18} color={sound.accent} />
                </View>
                <AppText variant="bodyStrong" numberOfLines={1}>
                  {t(sound.nameKey)}
                </AppText>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      ) : null}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <AppText variant="heading">{t('all-sounds')}</AppText>
          <AppText variant="caption" tone="muted">
            {filtered.length}
          </AppText>
        </View>
        {filtered.length === 0 ? (
          <View
            style={[
              styles.empty,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name="search-outline"
              size={28}
              color={colors.textSubtle}
            />
            <AppText variant="subheading">{t('no-results')}</AppText>
            <AppText variant="body" tone="muted" style={styles.emptyBody}>
              {t('no-results-body')}
            </AppText>
          </View>
        ) : (
          <View style={styles.list}>
            {filtered.map((sound) => (
              <SoundCard
                key={sound.id}
                sound={sound}
                isFavorite={favorites.includes(sound.id)}
                onPress={() => openSound(sound)}
                onToggleFavorite={() => toggleFavorite(sound.id)}
                isActive={isPlaying && selectedSound.id === sound.id}
              />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  headerCopy: {
    flex: 1,
    gap: 2,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    height: 52,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Ubuntu',
    fontSize: 15,
    height: '100%',
  },
  chipScroll: {
    marginHorizontal: -spacing.xs,
    marginBottom: spacing.xl,
  },
  chipRow: {
    gap: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  chip: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  section: {
    gap: spacing.md,
    marginBottom: spacing['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  featuredRow: {
    gap: spacing.md,
    paddingRight: spacing.xl,
  },
  recentRow: {
    gap: spacing.sm,
    paddingRight: spacing.xl,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingRight: spacing.lg,
    paddingLeft: spacing.xs,
  },
  recentIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    gap: spacing.sm,
  },
  empty: {
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing['2xl'],
  },
  emptyBody: {
    textAlign: 'center',
  },
});
