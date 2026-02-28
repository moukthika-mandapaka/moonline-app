import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, ZODIAC_SIGNS, getZodiacFromBirthdate } from '@constants/theme';
import { useUserProfileStore } from '@store/userProfile';
import { clearCachedQuote } from '@store/quoteCache';
import { StarField } from '@components/StarField';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile, setProfile, clearProfile } = useUserProfileStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile?.name ?? '');
  const [editBirthdate, setEditBirthdate] = useState(() => {
    if (!profile?.birthdate) return '';
    const d = new Date(profile.birthdate);
    return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
  });
  const [editZodiac, setEditZodiac] = useState(profile?.zodiacSign ?? '');
  const [devMode, setDevMode] = useState(false);

  const zodiac = profile ? ZODIAC_SIGNS.find((z) => z.name === profile.zodiacSign) : null;

  async function handleSave() {
    if (!editName.trim()) { Alert.alert('Name cannot be empty'); return; }
    const parts = editBirthdate.split('/').map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
      Alert.alert('Invalid date format. Use MM/DD/YYYY');
      return;
    }
    const z = ZODIAC_SIGNS.find((s) => s.name === editZodiac);
    if (!z) { Alert.alert('Please select a zodiac sign'); return; }

    const birthdate = new Date(parts[2], parts[0] - 1, parts[1]).toISOString();
    await setProfile({
      ...profile!,
      name: editName.trim(),
      birthdate,
      zodiacSign: z.name,
      zodiacSymbol: z.symbol,
      zodiacElement: z.element,
    });
    setIsEditing(false);
  }

  async function handleForceRefresh() {
    await clearCachedQuote();
    Alert.alert('Done', 'Cache cleared. Return to Today to generate a new card.');
  }

  async function handleResetApp() {
    Alert.alert(
      'Reset App',
      'This will clear all your data and return to onboarding. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await clearCachedQuote();
            await clearProfile();
            router.replace('/onboarding');
          },
        },
      ]
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StarField />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Profile</Text>
          <Text style={styles.subtitle}>Shape your cosmic identity</Text>
        </View>

        {/* Profile card */}
        <LinearGradient colors={['#13102A', '#0D0B22']} style={styles.profileCard}>
          <View style={styles.profileCardInner}>
            <View style={styles.profileTop}>
              <View>
                <Text style={styles.profileName}>{profile?.name ?? '—'}</Text>
                <Text style={styles.profileZodiac}>
                  {zodiac?.symbol} {profile?.zodiacSign} · {zodiac?.element}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  setEditName(profile?.name ?? '');
                  setEditZodiac(profile?.zodiacSign ?? '');
                  setIsEditing(!isEditing);
                }}
                style={styles.editButton}
              >
                <Text style={styles.editButtonText}>{isEditing ? 'Cancel' : 'Edit'}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            {!isEditing ? (
              <View style={styles.infoRows}>
                <InfoRow label="Name" value={profile?.name ?? '—'} />
                <InfoRow label="Birthdate" value={
                  profile ? new Date(profile.birthdate).toLocaleDateString('en-US', {
                    month: 'long', day: 'numeric', year: 'numeric'
                  }) : '—'
                } />
                <InfoRow label="Sign" value={`${zodiac?.symbol} ${profile?.zodiacSign}`} />
                <InfoRow label="Element" value={zodiac?.element ?? '—'} />
              </View>
            ) : (
              <View style={styles.editForm}>
                <Text style={styles.fieldLabel}>Name</Text>
                <TextInput
                  style={styles.input}
                  value={editName}
                  onChangeText={setEditName}
                  placeholderTextColor={Colors.textMuted}
                />

                <Text style={styles.fieldLabel}>Birthdate (MM/DD/YYYY)</Text>
                <TextInput
                  style={styles.input}
                  value={editBirthdate}
                  onChangeText={setEditBirthdate}
                  keyboardType="numbers-and-punctuation"
                  maxLength={10}
                  placeholderTextColor={Colors.textMuted}
                />

                <Text style={styles.fieldLabel}>Zodiac Sign</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    {ZODIAC_SIGNS.map((z) => (
                      <TouchableOpacity
                        key={z.name}
                        onPress={() => setEditZodiac(z.name)}
                        style={[styles.zodiacChip, editZodiac === z.name && styles.zodiacChipActive]}
                      >
                        <Text style={[styles.zodiacChipText, editZodiac === z.name && styles.zodiacChipTextActive]}>
                          {z.symbol} {z.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>

                <TouchableOpacity onPress={handleSave} style={styles.saveButton} activeOpacity={0.8}>
                  <LinearGradient colors={[Colors.goldDim, Colors.gold]} start={{x:0,y:0}} end={{x:1,y:0}} style={styles.saveGradient}>
                    <Text style={styles.saveText}>Save Changes</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </LinearGradient>

        {/* Dev tools */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Developer Tools</Text>
            <Switch
              value={devMode}
              onValueChange={setDevMode}
              thumbColor={devMode ? Colors.gold : Colors.textMuted}
              trackColor={{ false: '#2E2558', true: Colors.goldDim }}
            />
          </View>

          {devMode && (
            <View style={styles.devActions}>
              <DevButton
                label="⟳ Force Quote Refresh"
                desc="Clears today's cache so a new quote generates on next open."
                onPress={handleForceRefresh}
              />
              <DevButton
                label="✕ Reset All Data"
                desc="Clears profile, history, and returns to onboarding."
                onPress={handleResetApp}
                danger
              />
            </View>
          )}
        </View>

        {/* App info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Custom Affirmations · v1.0.0</Text>
          <Text style={styles.appInfoText}>Powered by Claude · API Ninjas · ZenQuotes</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function DevButton({ label, desc, onPress, danger }: {
  label: string; desc: string; onPress: () => void; danger?: boolean;
}) {
  return (
    <TouchableOpacity style={styles.devButton} onPress={onPress} activeOpacity={0.8}>
      <Text style={[styles.devButtonLabel, danger && { color: '#CC5544' }]}>{label}</Text>
      <Text style={styles.devButtonDesc}>{desc}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05050F' },
  scroll: { paddingHorizontal: 24, paddingBottom: 48 },
  header: { alignItems: 'center', paddingTop: 20, paddingBottom: 28 },
  title: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 26,
    color: Colors.goldLight,
    letterSpacing: 1,
  },
  subtitle: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
    letterSpacing: 3,
    marginTop: 4,
  },
  profileCard: { borderRadius: 16, marginBottom: 28 },
  profileCardInner: {
    margin: 1,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#2E2558',
    padding: 20,
  },
  profileTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  profileName: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 22,
    color: Colors.textPrimary,
  },
  profileZodiac: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 14,
    color: Colors.gold,
    marginTop: 4,
    letterSpacing: 1,
  },
  editButton: {
    borderWidth: 1,
    borderColor: Colors.goldDim,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  editButtonText: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 12,
    color: Colors.gold,
    letterSpacing: 1,
  },
  divider: { height: 1, backgroundColor: '#2E2558', marginVertical: 16 },
  infoRows: { gap: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between' },
  infoLabel: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 13,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  infoValue: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 13,
    color: Colors.textPrimary,
  },
  editForm: {},
  fieldLabel: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
    letterSpacing: 2,
    marginBottom: 8,
    marginTop: 12,
    textTransform: 'uppercase',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.goldDim,
    paddingVertical: 10,
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 16,
    color: Colors.textPrimary,
    backgroundColor: 'transparent',
  },
  zodiacChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2E2558',
    backgroundColor: '#13102A',
  },
  zodiacChipActive: { borderColor: Colors.gold, backgroundColor: '#1A1740' },
  zodiacChipText: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
  },
  zodiacChipTextActive: { color: Colors.textPrimary },
  saveButton: { marginTop: 20, borderRadius: 30, overflow: 'hidden' },
  saveGradient: { paddingVertical: 14, alignItems: 'center' },
  saveText: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 14,
    color: '#05050F',
    letterSpacing: 1.5,
  },
  section: {
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#2E2558',
    borderRadius: 14,
    padding: 18,
    backgroundColor: '#13102A',
  },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  sectionTitle: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 15,
    color: Colors.textSecondary,
    letterSpacing: 1,
  },
  devActions: { gap: 14, marginTop: 16 },
  devButton: {
    borderWidth: 1,
    borderColor: '#2E2558',
    borderRadius: 10,
    padding: 14,
  },
  devButtonLabel: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  devButtonDesc: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
    lineHeight: 18,
  },
  appInfo: { alignItems: 'center', gap: 4, opacity: 0.4 },
  appInfoText: {
    fontFamily: 'ViaodaLibre_400Regular',
    fontSize: 11,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
});