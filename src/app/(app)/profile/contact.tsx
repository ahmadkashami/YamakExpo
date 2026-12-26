import { useRouter } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackIcon } from '@/components/vehicle-details/icons';
import { colors, interactionOpacity, radius, spacing, typography } from '@/theme';

export default function ContactUsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const openingRef = useRef(false);
  const [isOpening, setIsOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  }, [router]);

  const handleCall = useCallback(async () => {
    if (openingRef.current) return;
    openingRef.current = true;
    setIsOpening(true);
    setError(null);
    try {
      await Linking.openURL('tel:+96550535103');
    } catch {
      setError('Unable to open the phone app. Please try again.');
    } finally {
      openingRef.current = false;
      setIsOpening(false);
    }
  }, []);

  return (
    <View style={styles.screen}>
      <View style={[styles.appBar, { paddingTop: insets.top + spacing.sm }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={8}
          onPress={goBack}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <BackIcon color={colors.subtitle} size={22} />
        </Pressable>
        <Text accessibilityRole="header" style={styles.appBarTitle}>Contact Us</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.label}>Customer Service</Text>
          <Text style={styles.phone}>+965 50535103</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Call Customer Service at +965 50535103"
            accessibilityState={{ disabled: isOpening, busy: isOpening }}
            disabled={isOpening}
            onPress={() => { void handleCall(); }}
            style={({ pressed }) => [styles.callButton,
              (pressed || isOpening) && styles.pressed]}
          >
            <Text style={styles.callLabel}>{isOpening ? 'Opening…' : 'Call Customer Service'}</Text>
          </Pressable>
          {error === null ? null : (
            <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
              {error}
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.phonePrefix },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    minHeight: 52,
  },
  iconButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  appBarTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: colors.title,
  },
  content: { padding: spacing.lg },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.heroPlate,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  label: { ...typography.subtitle, color: colors.title },
  phone: { ...typography.body, color: colors.fieldText },
  callButton: {
    backgroundColor: colors.navyDeep,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callLabel: { ...typography.buttonLabel, color: colors.brandText, textAlign: 'center' },
  pressed: { opacity: interactionOpacity.pressed },
  error: { ...typography.body, color: colors.error },
});
