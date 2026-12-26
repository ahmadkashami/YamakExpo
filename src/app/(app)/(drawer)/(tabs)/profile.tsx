import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { Alert, Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import { useAuth } from '@/auth';
import { colors } from '@/theme/colors';
import { fontWeight } from '@/theme/typography';
import { spacing } from '@/theme/spacing';

const YAMAK_WEBSITE_URL = 'https://yamak-kw.com';
const PRIVACY_POLICY_URL = 'https://yamak-kw.com/privacy';
const POWERED_BY_YAMAK_URL = 'https://yamak-kw.com';

type ProfileMenuItemProps = {
  label: string;
  onPress: () => void;
  testID?: string;
  external?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
};

function ProfileMenuItem({ label, onPress, testID, external = false, disabled = false, icon }: ProfileMenuItemProps) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityState={{ disabled, busy: disabled }}
      style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
      accessibilityRole="button"
      accessibilityLabel={external ? `${label} (opens in browser)` : label}
    >
      {icon ? <View style={styles.menuLabelWithIcon}>
        {icon}
        <Text style={styles.menuLabel}>{label}</Text>
      </View> : <Text style={styles.menuLabel}>{label}</Text>}
      <Text style={styles.chevron}>{'›'}</Text>
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const openingPrivacyRef = useRef(false);
  const [isOpeningPrivacy, setIsOpeningPrivacy] = useState(false);

  // B3.4: the single real entry point to the protected My Requests list.
  const handleMyRequests = useCallback(() => {
    router.push('/my-requests');
  }, [router]);

  const handleMyCars = useCallback(() => {
    // Same typed-route fallback as Edit Profile until Expo regenerates routes.
    router.push('/my-cars' as never);
  }, [router]);

  const handleFavorites = useCallback(() => {
    router.push('/favorites' as never);
  }, [router]);

  const handleContactUs = useCallback(() => {
    router.push('/profile/contact' as never);
  }, [router]);

  const handleJoinUs = useCallback(() => {
    router.push('/profile/join-us' as never);
  }, [router]);

  // B4.2/B4.3: the single real entry point to the protected Edit Profile route.
  // The target screen keeps Name/Phone edits local, so no refresh or
  // revalidation is needed when returning to this hub.
  const handleEditProfile = useCallback(() => {
    // Cast only until Expo regenerates typed routes for the new file; the
    // resolved URL is /profile/edit under the same (app) auth gate.
    router.push('/profile/edit' as never);
  }, [router]);

  const handleLogout = useCallback(() => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await signOut();
        },
      },
    ]);
  }, [signOut]);

  const handleShareApp = useCallback(async () => {
    try {
      await Share.share({
        message: `Try Yamak — Kuwait road assistance support\n${YAMAK_WEBSITE_URL}`,
      });
    } catch (error) {
      // Silently ignore; Share API can throw in some environments
      console.warn('Share cancelled or failed', error);
    }
  }, []);

  const handleOpenUrl = useCallback(async (url: string) => {
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return true;
      }
    } catch (error) {
      console.warn('Failed to open URL', error);
    }
    return false;
  }, []);

  const handlePrivacyPolicy = useCallback(async () => {
    if (openingPrivacyRef.current) return;
    openingPrivacyRef.current = true;
    setIsOpeningPrivacy(true);
    try {
      const opened = await handleOpenUrl(PRIVACY_POLICY_URL);
      if (!opened) {
        Alert.alert('Privacy & Policy', 'Unable to open the browser. Please try again.');
      }
    } finally {
      openingPrivacyRef.current = false;
      setIsOpeningPrivacy(false);
    }
  }, [handleOpenUrl]);

  const handleAboutUs = useCallback(() => {
    void handleOpenUrl(YAMAK_WEBSITE_URL);
  }, [handleOpenUrl]);

  const handlePoweredBy = useCallback(() => {
    void handleOpenUrl(POWERED_BY_YAMAK_URL);
  }, [handleOpenUrl]);

  const displayName = user?.name ?? '';
  const displayEmail = user?.email ?? '';
  const initials = displayName
    ? displayName
        .split(' ')
        .filter(Boolean)
        .map(part => part[0]?.toUpperCase())
        .slice(0, 2)
        .join('')
    : 'YA';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitials}>{initials}</Text>
        </View>
        <View style={styles.identityTextWrap}>
          {displayName ? <Text style={styles.userName}>{displayName}</Text> : null}
          {displayEmail ? <Text style={styles.userEmail}>{displayEmail}</Text> : null}
        </View>
      </View>

      <View style={styles.menu}>
        <ProfileMenuItem
          label="My Requests"
          onPress={handleMyRequests}
          testID="menu-my-requests"
        />
        {/* B4.2: exactly one new entry point; every pre-existing item stays. */}
        <ProfileMenuItem
          label="Edit Profile"
          onPress={handleEditProfile}
          testID="menu-edit-profile"
        />
        <ProfileMenuItem label="My Cars" onPress={handleMyCars} testID="menu-my-cars" />
        <ProfileMenuItem label="Favorites" onPress={handleFavorites} testID="menu-favorites"
          icon={<SymbolView name={{ ios: 'heart', android: 'favorite_border', web: 'favorite_border' }}
            size={20} tintColor={colors.primary} />} />
        <ProfileMenuItem label="Contact Us" onPress={handleContactUs} testID="menu-contact-us" />
        <ProfileMenuItem label="Join Us" onPress={handleJoinUs} testID="menu-join-us" />
        <ProfileMenuItem
          label="Privacy & Policy"
          onPress={handlePrivacyPolicy}
          external
          disabled={isOpeningPrivacy}
          testID="menu-privacy-policy"
        />
        <ProfileMenuItem label="Share" onPress={handleShareApp} testID="menu-share" />
        <ProfileMenuItem
          label="About Us"
          onPress={handleAboutUs}
          external
          testID="menu-about-us"
        />
        <ProfileMenuItem
          label="Powered By Yamak"
          onPress={handlePoweredBy}
          external
          testID="menu-powered-by"
        />
        <ProfileMenuItem label="Logout" onPress={handleLogout} testID="menu-logout" />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Powered By Yamak</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl * 1.5,
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xxl,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 6,
    borderColor: colors.surface,
  },
  avatarInitials: {
    fontWeight: fontWeight.bold,
    fontSize: 36,
    color: colors.brandText,
    textAlign: 'center',
  },
  identityTextWrap: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  userName: {
    color: colors.title,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: spacing.xs,
    fontWeight: fontWeight.medium,
  },
  userEmail: {
    color: colors.subtitle,
    fontSize: 14,
    textAlign: 'center',
    fontWeight: fontWeight.medium,
  },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    shadowColor: 'black',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  menuItemPressed: {
    opacity: 0.6,
  },
  menuLabel: {
    fontSize: 16,
    color: colors.title,
    fontWeight: fontWeight.medium,
  },
  menuLabelWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  chevron: {
    fontSize: 24,
    color: colors.subtitle,
    marginLeft: spacing.md,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  footerText: {
    color: colors.subtitle,
    fontSize: 12,
    fontWeight: fontWeight.medium,
  },
});
