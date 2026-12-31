import React, { useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing, type ThemePreference } from '../../constants/theme';
import { useI18n } from '../../state/I18nProvider';
import { usePlayer } from '../../state/PlayerProvider';
import { useTheme } from '../../state/ThemeProvider';
import { AppText } from '../../components/AppText';
import { LanguageSheet } from '../../components/LanguageSheet';
import { Screen } from '../../components/Screen';

const THEME_OPTIONS: {
  value: ThemePreference;
  labelKey: 'theme-system' | 'theme-light' | 'theme-dark';
  icon: 'phone-portrait-outline' | 'sunny-outline' | 'moon-outline';
}[] = [
  { value: 'system', labelKey: 'theme-system', icon: 'phone-portrait-outline' },
  { value: 'light', labelKey: 'theme-light', icon: 'sunny-outline' },
  { value: 'dark', labelKey: 'theme-dark', icon: 'moon-outline' },
];

export default function SettingsScreen() {
  const { colors, preference, setPreference } = useTheme();
  const { t, language } = useI18n();
  const { fadeOut, setFadeOut } = usePlayer();
  const [languageOpen, setLanguageOpen] = useState(false);
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="title">{t('settings')}</AppText>
      </View>

      <View style={styles.section}>
        <AppText variant="heading">{t('appearance')}</AppText>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <AppText variant="caption" tone="muted">
            {t('theme')}
          </AppText>
          <View style={styles.themeRow}>
            {THEME_OPTIONS.map((option) => {
              const selected = preference === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => setPreference(option.value)}
                  accessibilityRole="button"
                  accessibilityLabel={t(option.labelKey)}
                  accessibilityState={{ selected }}
                  style={[
                    styles.themeOption,
                    {
                      backgroundColor: selected
                        ? colors.accentSoft
                        : colors.surfaceMuted,
                      borderColor: selected ? colors.accent : 'transparent',
                    },
                  ]}
                >
                  <Ionicons
                    name={option.icon}
                    size={20}
                    color={selected ? colors.accent : colors.textMuted}
                  />
                  <AppText
                    variant="caption"
                    style={{ color: selected ? colors.accent : colors.textMuted }}
                  >
                    {t(option.labelKey)}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <AppText variant="heading">{t('language')}</AppText>
        <Pressable
          onPress={() => setLanguageOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`${t('language')}: ${language.nativeName}`}
          accessibilityHint={t('change-language')}
          style={[
            styles.row,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.rowIcon, { backgroundColor: colors.accentSoft }]}>
            <Ionicons name="globe-outline" size={20} color={colors.accent} />
          </View>
          <View style={styles.rowCopy}>
            <AppText variant="bodyStrong">{language.nativeName}</AppText>
            <AppText variant="caption" tone="muted">
              {language.name}
            </AppText>
          </View>
          <AppText variant="caption" tone="accent">
            {t('change-language')}
          </AppText>
        </Pressable>
      </View>

      <View style={styles.section}>
        <AppText variant="heading">{t('playback')}</AppText>
        <View
          style={[
            styles.row,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.rowIcon, { backgroundColor: colors.accentSoft }]}>
            <Ionicons name="moon-outline" size={20} color={colors.accent} />
          </View>
          <View style={styles.rowCopy}>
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

      <View style={styles.section}>
        <AppText variant="heading">{t('about')}</AppText>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.infoRow}>
            <Ionicons name="sparkles-outline" size={20} color={colors.accent} />
            <View style={styles.rowCopy}>
              <AppText variant="bodyStrong">{t('about-body')}</AppText>
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Ionicons name="shield-checkmark-outline" size={20} color={colors.accent} />
            <View style={styles.rowCopy}>
              <AppText variant="bodyStrong">{t('privacy')}</AppText>
              <AppText variant="caption" tone="muted">
                {t('privacy-body')}
              </AppText>
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Ionicons name="code-slash-outline" size={20} color={colors.accent} />
            <View style={styles.rowCopy}>
              <AppText variant="bodyStrong">{t('open-source')}</AppText>
              <AppText variant="caption" tone="muted">
                {t('open-source-body')}
              </AppText>
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Ionicons name="document-text-outline" size={20} color={colors.accent} />
            <View style={styles.rowCopy}>
              <AppText variant="bodyStrong">{t('licenses')}</AppText>
              <AppText variant="caption" tone="muted">
                {t('licenses-body')}
              </AppText>
            </View>
          </View>
        </View>
        <AppText variant="caption" tone="subtle" style={styles.version}>
          {t('version', { version })}
        </AppText>
      </View>

      <LanguageSheet
        visible={languageOpen}
        onClose={() => setLanguageOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.xl,
  },
  section: {
    gap: spacing.md,
    marginBottom: spacing['2xl'],
  },
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  themeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  themeOption: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  rowIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowCopy: {
    flex: 1,
    gap: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
  version: {
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
