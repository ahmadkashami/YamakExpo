import { useRouter } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackIcon } from '@/components/vehicle-details/icons';
import { colors, interactionOpacity, radius, spacing, typography } from '@/theme';

const CONTACT_ACTIONS = [
  { label: 'Contact Help', accessibilityLabel: 'Call +965 50535103', url: 'tel:+96550535103', failure: 'Unable to open the phone app.' },
  { label: 'yamak.app@gmail.com', accessibilityLabel: 'Email yamak.app@gmail.com', url: 'mailto:yamak.app@gmail.com', failure: 'Unable to open the email app.' },
  { label: 'https://yamak-kw.com', accessibilityLabel: 'Open https://yamak-kw.com in browser', url: 'https://yamak-kw.com', failure: 'Unable to open the browser.' },
] as const;

export default function JoinUsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const openingRef = useRef(false);
  const [openingUrl, setOpeningUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const goBack = useCallback(() => {
    router.replace('/profile');
  }, [router]);

  const handleOpen = useCallback(async (action: typeof CONTACT_ACTIONS[number]) => {
    if (openingRef.current) return;
    openingRef.current = true;
    setOpeningUrl(action.url);
    setError(null);
    try {
      await Linking.openURL(action.url);
    } catch {
      setError(`${action.failure} Please try again using the same button.`);
    } finally {
      openingRef.current = false;
      setOpeningUrl(null);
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
        <Text accessibilityRole="header" style={styles.appBarTitle}>Join Us</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text accessibilityRole="header" style={styles.heading}>Join Our Team</Text>
          <Text style={styles.body}>and you can go online with our map</Text>
          <Text accessibilityRole="header" style={styles.heading}>How To Apply For It</Text>
          <Text style={styles.heading}>1. Prepare all your paper needed</Text>
          <Text style={styles.body}>- company info (name - logo - address)</Text>
          <Text style={styles.body}>- driver info (name - email - picture)</Text>
          <Text style={styles.heading}>2. Send Information To Us</Text>
          <Text style={styles.body}>- Mail to : "yamak.app@gmail.com"</Text>
          <Text style={styles.body}>- Call us : "+965 50535103"</Text>

          {CONTACT_ACTIONS.map(action => (
            <Pressable
              key={action.url}
              accessibilityRole="button"
              accessibilityLabel={action.accessibilityLabel}
              accessibilityState={{ disabled: openingUrl !== null, busy: openingUrl === action.url }}
              disabled={openingUrl !== null}
              onPress={() => { void handleOpen(action); }}
              style={({ pressed }) => [styles.actionButton,
                (pressed || openingUrl !== null) && styles.pressed]}
            >
              <Text style={styles.actionLabel}>{openingUrl === action.url ? 'Opening…' : action.label}</Text>
            </Pressable>
          ))}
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
  heading: { ...typography.subtitle, color: colors.title },
  body: { ...typography.body, color: colors.fieldText },
  actionButton: {
    backgroundColor: colors.navyDeep,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: { ...typography.buttonLabel, color: colors.brandText, textAlign: 'center' },
  pressed: { opacity: interactionOpacity.pressed },
  error: { ...typography.body, color: colors.error },
});
