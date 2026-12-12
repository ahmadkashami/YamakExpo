import { useRouter } from 'expo-router';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { ApiError, createMyCar, updateMyCar, type MyCar, type UpdateMyCarRequest } from '@/api';
import { extractBackendMessage } from '@/api/api-error';
import { useAuth } from '@/auth';
import { ApiErrorRow } from '@/components/home/ApiErrorRow';
import { BackIcon } from '@/components/vehicle-details/icons';
import { useMyCars } from '@/hooks/use-my-cars';
import { colors, interactionOpacity, radius, spacing, typography } from '@/theme';

type CarDraft = { make: string; model: string; year: string };
type FieldErrors = Partial<Record<keyof CarDraft, string>>;
const fields = ['make', 'model', 'year'] as const;
const labels = { make: 'Make', model: 'Model', year: 'Year' };
const emptyDraft: CarDraft = { make: '', model: '', year: '' };
const uncertainSaveMessage = 'Creation may have succeeded even if the response was lost. Check My Cars before submitting again.';
const uncertainUpdateMessage = 'The update could not be confirmed. Check My Cars before saving again.';

function buildEditPayload(original: MyCar, draft: CarDraft): UpdateMyCarRequest {
  const payload: UpdateMyCarRequest = {};
  for (const field of fields) {
    if (draft[field] === (original[field] ?? '')) continue;
    const value = draft[field].trim() || null;
    if (value !== original[field]) payload[field] = value;
  }
  return payload;
}

function validateEditPayload(payload: UpdateMyCarRequest): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of fields) {
    const maxLength = field === 'year' ? 20 : 255;
    const value = payload[field];
    if (typeof value === 'string' && Array.from(value).length > maxLength) {
      errors[field] = `Maximum ${maxLength} characters.`;
    }
  }
  return errors;
}

function validateDraft(draft: CarDraft): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of fields) {
    if (draft[field].length === 0) {
      errors[field] = `${labels[field]} is required.`;
    } else if (field !== 'year' && draft[field].length > 255) {
      errors[field] = 'Maximum 255 characters.';
    }
  }
  if (draft.year.length > 0 && (
    !/^[0-9]{4}$/.test(draft.year) || Number(draft.year) < 1900 ||
    Number(draft.year) > new Date().getFullYear()
  )) {
    errors.year = `Enter a four-digit year between 1900 and ${new Date().getFullYear()}.`;
  }
  return errors;
}

function readFieldErrors(body: unknown): FieldErrors {
  if (typeof body !== 'object' || body === null) return {};
  const errors = (body as { errors?: unknown }).errors;
  if (typeof errors !== 'object' || errors === null) return {};
  const details = (errors as { details?: unknown }).details;
  if (!Array.isArray(details)) return {};
  const result: FieldErrors = {};
  for (const detail of details) {
    if (typeof detail !== 'object' || detail === null) continue;
    for (const field of fields) {
      if (detail.field === field) {
        const message = extractBackendMessage({ message: detail.message });
        if (message !== undefined) result[field] = message;
      }
    }
  }
  return result;
}

function isCarResponse(value: unknown, ownerId: string, expectedId?: number): boolean {
  if (typeof value !== 'object' || value === null) return false;
  const response = value as Record<string, unknown>;
  if (response.success !== true || typeof response.message !== 'string' || response.errors !== null ||
    typeof response.data !== 'object' || response.data === null || Array.isArray(response.data)) return false;
  const car = response.data as Record<string, unknown>;
  if (typeof car.id !== 'number' || !Number.isInteger(car.id) || car.id <= 0) return false;
  if (expectedId !== undefined && car.id !== expectedId) return false;
  return car._id === String(car.id) && car.userId === ownerId &&
    fields.every(field => car[field] === null || typeof car[field] === 'string') &&
    typeof car.type === 'string' && typeof car.status === 'string' &&
    (car.createdAt === null || typeof car.createdAt === 'string') &&
    (car.updatedAt === null || typeof car.updatedAt === 'string');
}

function PencilIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M16 4l4 4M4 16L16 4a2.83 2.83 0 014 4L8 20l-5 1 1-5z"
        stroke={colors.primary}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function MyCarCard({ car, onEdit, disabled, busy }: {
  car: MyCar;
  onEdit: (car: MyCar) => void;
  disabled: boolean;
  busy: boolean;
}) {
  const make = car.make?.trim() || 'Not provided';
  const model = car.model?.trim() || 'Not provided';
  const year = car.year?.trim() || 'Not provided';

  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <View
          accessible
          accessibilityLabel={`Make: ${make}, Model: ${model}, Year: ${year}, Type: ${car.type}, Status: ${car.status}`}
          style={styles.cardInfo}
        >
          <Text style={styles.field}>Make: {make}</Text>
          <Text style={styles.field}>Model: {model}</Text>
          <Text style={styles.field}>Year: {year}</Text>
          <Text style={styles.field}>Type: {car.type}</Text>
          <Text style={styles.field}>Status: {car.status}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Edit ${make} ${model}, year ${year}`}
          accessibilityState={{ disabled, busy }}
          disabled={disabled}
          onPress={() => onEdit(car)}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed, disabled && styles.disabled]}
        >
          <PencilIcon />
        </Pressable>
      </View>
    </View>
  );
}

export default function MyCarsScreen() {
  const { status, user, accessToken } = useAuth();
  if (status !== 'authenticated' || user === null || accessToken === null) return null;

  // A new session gets a fresh form and list; no previous draft or completion can cross accounts.
  return <MyCarsContent key={`${user.id}:${accessToken}`} ownerId={String(user.id)} />;
}

function MyCarsContent({ ownerId }: { ownerId: string }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { cars, isLoading, isRefreshing, error, isEmpty, refresh, retry, refreshAfterMutation } = useMyCars();
  const [formOpen, setFormOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<MyCar | null>(null);
  const [draft, setDraft] = useState<CarDraft>(emptyDraft);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ kind: 'success' | 'neutral'; text: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const savingRef = useRef(false);
  const mountedRef = useRef(false);
  const listRef = useRef<FlatList<MyCar>>(null);
  const hasEditChanges = editingCar !== null && Object.keys(buildEditPayload(editingCar, draft)).length > 0;
  const saveDisabled = isSaving || (editingCar !== null && !hasEditChanges);

  useLayoutEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  function closeForm() {
    if (savingRef.current) return;
    setFormOpen(false);
    setEditingCar(null);
    setDraft(emptyDraft);
    setFieldErrors({});
    setSaveError(null);
  }

  function openForm() {
    if (savingRef.current || formOpen) return;
    setEditingCar(null);
    setDraft(emptyDraft);
    setFieldErrors({});
    setSaveError(null);
    setNotice(null);
    setFormOpen(true);
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }

  function openEditForm(car: MyCar) {
    if (savingRef.current || formOpen) return;
    setEditingCar({ ...car });
    setDraft({ make: car.make ?? '', model: car.model ?? '', year: car.year ?? '' });
    setFieldErrors({});
    setSaveError(null);
    setNotice(null);
    setFormOpen(true);
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }

  async function saveCar() {
    if (savingRef.current || !formOpen || !mountedRef.current) return;
    if (editingCar !== null) {
      const target = editingCar;
      const payload = buildEditPayload(target, draft);
      if (Object.keys(payload).length === 0) return;
      const errors = validateEditPayload(payload);
      setFieldErrors(errors);
      setSaveError(null);
      if (Object.keys(errors).length > 0) return;

      savingRef.current = true;
      setIsSaving(true);
      try {
        const response = await updateMyCar(target.id, payload);
        if (!mountedRef.current) return;
        if (!isCarResponse(response, ownerId, target.id)) {
          setSaveError(uncertainUpdateMessage);
          return;
        }
        setFormOpen(false);
        setEditingCar(null);
        setDraft(emptyDraft);
        setFieldErrors({});
        setNotice({ kind: 'success', text: 'Car updated.' });
        refreshAfterMutation(response.data);
      } catch (cause) {
        if (!mountedRef.current) return;
        if (cause instanceof ApiError && cause.status === 404) {
          setFormOpen(false);
          setEditingCar(null);
          setDraft(emptyDraft);
          setFieldErrors({});
          setNotice({ kind: 'neutral', text: 'Car is no longer available.' });
          refreshAfterMutation();
        } else if (cause instanceof ApiError && cause.status === 422) {
          const errors = readFieldErrors(cause.body);
          setFieldErrors(errors);
          setSaveError(Object.keys(errors).length > 0
            ? 'Please check the highlighted fields. The car could not be updated.'
            : 'The car could not be updated. Please check the entered details.');
        } else if (cause instanceof ApiError && cause.status === 401) {
          setSaveError('Session expired. Please sign in again.');
        } else if (cause instanceof ApiError && cause.status === 403) {
          setSaveError('Not authorized. You do not have permission to edit this car.');
        } else {
          setSaveError(uncertainUpdateMessage);
        }
      } finally {
        savingRef.current = false;
        if (mountedRef.current) setIsSaving(false);
      }
      return;
    }
    const payload = { make: draft.make.trim(), model: draft.model.trim(), year: draft.year.trim() };
    const errors = validateDraft(payload);
    setFieldErrors(errors);
    setSaveError(null);
    if (Object.keys(errors).length > 0) return;

    savingRef.current = true;
    setIsSaving(true);
    try {
      const response = await createMyCar(payload);
      if (!mountedRef.current) return;
      if (!isCarResponse(response, ownerId)) {
        setSaveError(`The server response could not be confirmed. ${uncertainSaveMessage}`);
        return;
      }
      setFormOpen(false);
      setDraft(emptyDraft);
      setFieldErrors({});
      setNotice({ kind: 'success', text: 'Car added.' });
      refreshAfterMutation();
    } catch (cause) {
      if (!mountedRef.current) return;
      if (cause instanceof ApiError && cause.status === 422) {
        const errors = readFieldErrors(cause.body);
        setFieldErrors(errors);
        setSaveError(Object.keys(errors).length > 0
          ? 'Please check the highlighted fields. The car could not be saved.'
          : 'The car could not be saved. Please check the entered details.');
      } else if (cause instanceof ApiError && cause.status === 401) {
        setSaveError('Session expired. Please sign in again.');
      } else if (cause instanceof ApiError && cause.status === 403) {
        setSaveError('Not authorized. You do not have permission to add a car.');
      } else {
        setSaveError(`The car could not be confirmed as saved. ${uncertainSaveMessage}`);
      }
    } finally {
      savingRef.current = false;
      if (mountedRef.current) {
        setIsSaving(false);
      }
    }
  }

  const goBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  }, [router]);

  return (
    <View style={styles.screen}>
      <View style={[styles.appBar, { paddingTop: insets.top + spacing.sm }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={formOpen ? (editingCar === null ? 'Cancel adding car' : 'Cancel editing car') : 'Go back'}
          accessibilityState={{ disabled: isSaving }}
          disabled={isSaving}
          onPress={formOpen ? closeForm : goBack}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed, isSaving && styles.disabled]}
        >
          <BackIcon color={colors.subtitle} size={22} />
        </Pressable>
        <Text accessibilityRole="header" style={styles.title}>My Cars</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add Car"
          accessibilityState={{ disabled: formOpen || isSaving, expanded: formOpen && editingCar === null }}
          disabled={formOpen || isSaving}
          onPress={openForm}
          style={({ pressed }) => [styles.headerAction, pressed && styles.pressed, (formOpen || isSaving) && styles.disabled]}
        >
          <Text style={styles.actionText}>Add Car</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={cars}
        keyExtractor={car => String(car.id)}
        renderItem={({ item }) => (
          <MyCarCard
            car={item}
            onEdit={openEditForm}
            disabled={formOpen || isSaving}
            busy={isSaving && editingCar?.id === item.id}
          />
        )}
        refreshing={isRefreshing}
        onRefresh={refresh}
        alwaysBounceVertical
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + spacing.xxl }]}
        ListHeaderComponent={<>
          {formOpen && (
            <View style={styles.card}>
              <Text accessibilityRole="header" style={styles.noticeTitle}>{editingCar === null ? 'Add Car' : 'Edit Car'}</Text>
              {fields.map(field => (
                <View key={field} style={styles.formField}>
                  <Text style={styles.field}>{labels[field]}{editingCar === null ? ' (required)' : ' (optional)'}</Text>
                  <TextInput
                    accessibilityLabel={`${labels[field]}, ${editingCar === null ? 'required' : 'optional'}${fieldErrors[field] ? `, ${fieldErrors[field]}` : ''}`}
                    accessibilityState={{ disabled: isSaving }}
                    editable={!isSaving}
                    value={draft[field]}
                    onChangeText={value => {
                      if (savingRef.current) return;
                      setDraft(current => ({ ...current, [field]: value }));
                      setFieldErrors(current => ({ ...current, [field]: undefined }));
                    }}
                    keyboardType={field === 'year' && editingCar === null ? 'number-pad' : 'default'}
                    autoCorrect={false}
                    placeholderTextColor={colors.placeholder}
                    selectionColor={colors.navy}
                    style={[styles.input, fieldErrors[field] && styles.invalidInput]}
                  />
                  {fieldErrors[field] && (
                    <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.fieldError}>
                      {fieldErrors[field]}
                    </Text>
                  )}
                </View>
              ))}
              {saveError !== null && (
                <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.fieldError}>{saveError}</Text>
              )}
              <View style={styles.formActions}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={isSaving ? 'Saving car' : (editingCar === null ? 'Save car' : 'Save Changes')}
                  accessibilityState={{ disabled: saveDisabled, busy: isSaving }}
                  disabled={saveDisabled}
                  onPress={() => { void saveCar(); }}
                  style={({ pressed }) => [styles.saveButton, pressed && styles.pressed, saveDisabled && styles.disabled]}
                >
                  {isSaving && <ActivityIndicator color={colors.surface} />}
                  <Text style={styles.saveText}>{isSaving ? 'Saving…' : (editingCar === null ? 'Save' : 'Save Changes')}</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={editingCar === null ? 'Cancel adding car' : 'Cancel editing car'}
                  accessibilityState={{ disabled: isSaving }}
                  disabled={isSaving}
                  onPress={closeForm}
                  style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed, isSaving && styles.disabled]}
                >
                  <Text style={styles.actionText}>Cancel</Text>
                </Pressable>
              </View>
            </View>
          )}
          {notice !== null && (
            <Text
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              style={notice.kind === 'success' ? styles.savedMessage : styles.neutralMessage}
            >
              {notice.text}
            </Text>
          )}
          {error !== null && (
            <View style={styles.errorBox} accessibilityRole="alert" accessibilityLiveRegion="polite">
              <Text style={styles.noticeTitle}>
                {error.status === 401
                  ? 'Session expired'
                  : error.status === 403
                    ? 'Not authorized'
                    : 'Cars could not be loaded'}
              </Text>
              {notice?.text === 'Car updated.' && (
                <Text style={styles.stateText}>The car was updated, but the list could not be refreshed. Tap Retry to reload.</Text>
              )}
              <ApiErrorRow message={error.message} onRetry={retry} />
            </View>
          )}
        </>}
        ListEmptyComponent={isLoading || isRefreshing ? (
          <View style={styles.stateBox} accessibilityRole="text" accessibilityLabel="Loading cars">
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.stateText}>Loading cars…</Text>
          </View>
        ) : isEmpty ? (
          <View style={styles.stateBox}>
            <Text style={styles.noticeTitle}>No cars yet</Text>
            <Text style={styles.stateText}>Your saved cars will appear here.</Text>
          </View>
        ) : null}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.phonePrefix,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  iconButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: interactionOpacity.pressed,
  },
  title: {
    ...typography.subtitle,
    flex: 1,
    textAlign: 'center',
    color: colors.title,
  },
  listContent: {
    flexGrow: 1,
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  field: {
    ...typography.body,
    color: colors.title,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  cardInfo: {
    flex: 1,
    gap: spacing.sm,
  },
  errorBox: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  noticeTitle: {
    ...typography.subtitle,
    color: colors.title,
  },
  stateBox: {
    padding: spacing.xxl,
    alignItems: 'center',
    gap: spacing.md,
  },
  stateText: {
    ...typography.body,
    color: colors.subtitle,
    textAlign: 'center',
  },
  headerAction: {
    minWidth: 64,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    ...typography.label,
    color: colors.primary,
  },
  formField: {
    gap: spacing.sm,
  },
  input: {
    ...typography.body,
    color: colors.fieldText,
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  invalidInput: {
    borderColor: colors.error,
  },
  fieldError: {
    ...typography.body,
    color: colors.error,
  },
  formActions: {
    flexDirection: 'row',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  saveButton: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  saveText: {
    ...typography.label,
    color: colors.surface,
  },
  cancelButton: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  savedMessage: {
    ...typography.body,
    color: colors.successText,
    marginBottom: spacing.md,
  },
  neutralMessage: {
    ...typography.body,
    color: colors.subtitle,
    marginBottom: spacing.md,
  },
});
