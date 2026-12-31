import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../state/ThemeProvider';
import { useI18n } from '../state/I18nProvider';
import { TIMER_MINUTES, timerLabelKey } from '../utils/timers';
import { AppText } from './AppText';

export interface TimerSheetProps {
  visible: boolean;
  activeTimer: number | null;
  onClose: () => void;
  onSelect: (minutes: number | null) => void;
}

export function TimerSheet({
  visible,
  activeTimer,
  onClose,
  onSelect,
}: TimerSheetProps) {
  const { colors } = useTheme();
  const { t } = useI18n();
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
            {t('set-timer')}
          </AppText>
          <ScrollView
            style={styles.list}
            showsVerticalScrollIndicator={false}
          >
            <Pressable
              onPress={() => {
                onSelect(null);
                onClose();
              }}
              accessibilityRole="button"
              accessibilityLabel={t('timer-off')}
              accessibilityState={{ selected: activeTimer === null }}
              style={[
                styles.option,
                {
                  backgroundColor:
                    activeTimer === null
                      ? colors.accentSoft
                      : colors.surfaceMuted,
                },
              ]}
            >
              <AppText
                variant="bodyStrong"
                tone={activeTimer === null ? 'accent' : 'default'}
              >
                {t('timer-off')}
              </AppText>
              {activeTimer === null ? (
                <Ionicons name="checkmark" size={20} color={colors.accent} />
              ) : null}
            </Pressable>
            {TIMER_MINUTES.map((minutes) => {
              const selected = activeTimer === minutes;
              return (
                <Pressable
                  key={minutes}
                  onPress={() => {
                    onSelect(minutes);
                    onClose();
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={t(timerLabelKey(minutes))}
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
                  <AppText
                    variant="bodyStrong"
                    tone={selected ? 'accent' : 'default'}
                  >
                    {t(timerLabelKey(minutes))}
                  </AppText>
                  {selected ? (
                    <Ionicons
                      name="checkmark"
                      size={20}
                      color={colors.accent}
                    />
                  ) : null}
                </Pressable>
              );
            })}
          </ScrollView>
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
    maxHeight: '78%',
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
  list: {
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
  cancel: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
  },
});
