import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../state/ThemeProvider';
import { useI18n } from '../state/I18nProvider';
import { AppText } from './AppText';

export interface LanguageSheetProps {
  visible: boolean;
  onClose: () => void;
}

export function LanguageSheet({ visible, onClose }: LanguageSheetProps) {
  const { colors } = useTheme();
  const { t, language, languages, setLanguage } = useI18n();
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('close')}
          style={[styles.backdrop, { backgroundColor: colors.overlay }]}
          onPress={onClose}
        />
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.border,
              paddingBottom: Math.max(insets.bottom, spacing.lg),
            },
          ]}
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />
          <AppText variant="heading" style={styles.title}>
            {t('select-language')}
          </AppText>
          {languages.map((item) => {
            const selected = item.id === language.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => {
                  setLanguage(item);
                  onClose();
                }}
                accessibilityRole="radio"
                accessibilityLabel={item.nativeName}
                accessibilityState={{ selected }}
                style={[
                  styles.option,
                  {
                    backgroundColor: selected
                      ? colors.accentSoft
                      : colors.surfaceMuted,
                  },
                ]}
              >
                <View style={styles.copy}>
                  <AppText variant="bodyStrong">{item.nativeName}</AppText>
                  <AppText variant="caption" tone="muted">
                    {item.name}
                  </AppText>
                </View>
                {selected ? (
                  <Ionicons name="checkmark" size={20} color={colors.accent} />
                ) : null}
              </Pressable>
            );
          })}
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={t('cancel')}
            style={[styles.cancel, { backgroundColor: colors.surfaceMuted }]}
          >
            <AppText variant="bodyStrong">{t('cancel')}</AppText>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    marginBottom: spacing.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
  },
  copy: {
    flex: 1,
    gap: 1,
  },
  cancel: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    marginTop: spacing.xs,
  },
});
