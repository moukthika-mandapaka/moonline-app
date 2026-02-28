import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Animated, Platform, KeyboardAvoidingView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Colors, ZODIAC_SIGNS, getZodiacFromBirthdate } from '@constants/theme';
import { useUserProfileStore } from '@store/userProfile';
import { StarField } from '@components/StarField';

type Step = 'name' | 'birthdate' | 'zodiac' | 'ready';

export default function OnboardingScreen() {
  const router = useRouter();
  const { setProfile } = useUserProfileStore();
  const [step, setStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [birthdateInput, setBirthdateInput] = useState('');
  const [selectedZodiac, setSelectedZodiac] = useState('');
  const [autoZodiac, setAutoZodiac] = useState('');
  const fadeAnim = useRef(new Animated.Value(1)).current;

  function transitionStep(next: Step) {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
    setTimeout(() => setStep(next), 200);
  }

  function handleNameNext() {
    if (!name.trim()) { Alert.alert('Please enter your name'); return; }
    transitionStep('birthdate');
  }

  function handleBirthdateNext() {
    const parts = birthdateInput.split('/');
    if (parts.length !== 3) { Alert.alert('Please enter date as MM/DD/YYYY'); return; }
    const [m, d, y] = parts.map(Number);
    if (!m || !d || !y || y < 1900 || y > new Date().getFullYear()) { Alert.alert('Please enter a valid date'); return; }
    const auto = getZodiacFromBirthdate(m, d);
    setAutoZodiac(auto.name);
    setSelectedZodiac(auto.name);
    transitionStep('zodiac');
  }

  async function handleComplete() {
    const zodiac = ZODIAC_SIGNS.find((z) => z.name === selectedZodiac)!;
    const parts = birthdateInput.split('/').map(Number);
    const birthdate = new Date(parts[2], parts[0] - 1, parts[1]).toISOString();
    await setProfile({ name: name.trim(), birthdate, zodiacSign: zodiac.name, zodiacSymbol: zodiac.symbol, zodiacElement: zodiac.element, hasCompletedOnboarding: true });
    router.replace('/(tabs)/');
  }

  return (
    <View style={styles.container}>
      <StarField />
      <LinearGradient colors={['transparent', '#13102A']} style={StyleSheet.absoluteFillObject} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} />
      <KeyboardAvoidingView style={styles.inner} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <Text style={styles.appName}>Moonline</Text>
          <Text style={styles.tagline}>Your stars. Your truth.</Text>
        </View>
        <Animated.View style={[styles.stepContainer, { opacity: fadeAnim }]}>
          {step === 'name' && (
            <View style={styles.step}>
              <Text style={styles.stepLabel}>I.</Text>
              <Text style={styles.stepQuestion}>What shall the stars call you?</Text>
              <TextInput style={styles.input} placeholder="Your name" placeholderTextColor={Colors.textMuted} value={name} onChangeText={setName} autoFocus returnKeyType="next" onSubmitEditing={handleNameNext} />
              <TouchableOpacity style={styles.nextButton} onPress={handleNameNext} activeOpacity={0.8}>
                <LinearGradient colors={[Colors.goldDim, Colors.gold]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.nextGradient}>
                  <Text style={styles.nextText}>Continue →</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
          {step === 'birthdate' && (
            <View style={styles.step}>
              <Text style={styles.stepLabel}>II.</Text>
              <Text style={styles.stepQuestion}>When did you arrive in this world?</Text>
              <TextInput style={styles.input} placeholder="MM/DD/YYYY" placeholderTextColor={Colors.textMuted} value={birthdateInput} onChangeText={setBirthdateInput} keyboardType="numbers-and-punctuation" autoFocus returnKeyType="next" onSubmitEditing={handleBirthdateNext} maxLength={10} />
              <Text style={styles.hint}>Your birth date shapes your cosmic profile.</Text>
              <TouchableOpacity style={styles.nextButton} onPress={handleBirthdateNext} activeOpacity={0.8}>
                <LinearGradient colors={[Colors.goldDim, Colors.gold]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.nextGradient}>
                  <Text style={styles.nextText}>Continue →</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
          {step === 'zodiac' && (
            <View style={styles.step}>
              <Text style={styles.stepLabel}>III.</Text>
              <Text style={styles.stepQuestion}>Your sign</Text>
              {autoZodiac && <Text style={styles.hint}>Based on your birthdate: <Text style={{ color: Colors.gold }}>{autoZodiac}</Text>{'\n'}Feel free to choose another.</Text>}
              <ScrollView style={styles.zodiacGrid} showsVerticalScrollIndicator={false}>
                <View style={styles.zodiacList}>
                  {ZODIAC_SIGNS.map((z) => (
                    <TouchableOpacity key={z.name} style={[styles.zodiacItem, selectedZodiac === z.name && styles.zodiacItemSelected]} onPress={() => setSelectedZodiac(z.name)} activeOpacity={0.7}>
                      <Text style={styles.zodiacItemSymbol}>{z.symbol}</Text>
                      <View>
                        <Text style={[styles.zodiacItemName, selectedZodiac === z.name && styles.zodiacItemNameSelected]}>{z.name}</Text>
                        <Text style={styles.zodiacItemDate}>{z.dateRange}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
              <TouchableOpacity style={[styles.nextButton, !selectedZodiac && { opacity: 0.5 }]} onPress={() => selectedZodiac && transitionStep('ready')} activeOpacity={0.8} disabled={!selectedZodiac}>
                <LinearGradient colors={[Colors.goldDim, Colors.gold]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.nextGradient}>
                  <Text style={styles.nextText}>Continue →</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
          {step === 'ready' && (
            <View style={styles.step}>
              <Text style={styles.readySymbol}>✦</Text>
              <Text style={styles.readyTitle}>You're ready, {name.trim()}.</Text>
              <Text style={styles.readySubtitle}>Every morning, the cosmos will speak to you. Your first card awaits.</Text>
              <TouchableOpacity style={styles.nextButton} onPress={handleComplete} activeOpacity={0.8}>
                <LinearGradient colors={[Colors.goldDim, Colors.gold]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.nextGradient}>
                  <Text style={styles.nextText}>Draw Your First Card →</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>
        <View style={styles.dots}>
          {(['name', 'birthdate', 'zodiac', 'ready'] as Step[]).map((s) => (
            <View key={s} style={[styles.dot, step === s && styles.dotActive]} />
          ))}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05050F' },
  inner: { flex: 1, paddingHorizontal: 32, justifyContent: 'space-between', paddingTop: 80, paddingBottom: 50 },
  header: { alignItems: 'center', marginBottom: 40 },
  appName: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 28, color: Colors.goldLight, letterSpacing: 1, textAlign: 'center' },
  tagline: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 13, color: Colors.textMuted, letterSpacing: 3, marginTop: 6 },
  stepContainer: { flex: 1, justifyContent: 'center' },
  step: { alignItems: 'center' },
  stepLabel: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 13, color: Colors.goldDim, letterSpacing: 4, marginBottom: 10 },
  stepQuestion: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 22, color: Colors.textPrimary, textAlign: 'center', marginBottom: 28, lineHeight: 30 },
  input: { width: '100%', borderBottomWidth: 1, borderBottomColor: Colors.goldDim, paddingVertical: 12, fontFamily: 'ViaodaLibre_400Regular', fontSize: 18, color: Colors.textPrimary, textAlign: 'center', marginBottom: 8, backgroundColor: 'transparent' },
  hint: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center', marginBottom: 24, letterSpacing: 0.5, lineHeight: 18 },
  nextButton: { marginTop: 32, borderRadius: 30, overflow: 'hidden', alignSelf: 'stretch' },
  nextGradient: { paddingVertical: 14, alignItems: 'center', borderRadius: 30 },
  nextText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 15, color: '#05050F', letterSpacing: 1.5 },
  zodiacGrid: { maxHeight: 280, width: '100%', marginBottom: 8 },
  zodiacList: { gap: 8 },
  zodiacItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, borderWidth: 1, borderColor: '#2E2558', backgroundColor: '#13102A' },
  zodiacItemSelected: { borderColor: Colors.gold, backgroundColor: '#1A1740' },
  zodiacItemSymbol: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 20, color: Colors.gold, width: 30, textAlign: 'center' },
  zodiacItemName: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 15, color: Colors.textSecondary },
  zodiacItemNameSelected: { color: Colors.textPrimary },
  zodiacItemDate: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  readySymbol: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 48, color: Colors.gold, marginBottom: 20 },
  readyTitle: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 26, color: Colors.textPrimary, textAlign: 'center', marginBottom: 16 },
  readySubtitle: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 15, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.textMuted },
  dotActive: { backgroundColor: Colors.gold, width: 18 },
});