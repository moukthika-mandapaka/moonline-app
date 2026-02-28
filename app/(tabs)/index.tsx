import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, Share, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, ZODIAC_SIGNS } from '@constants/theme';
import { useUserProfileStore } from '@store/userProfile';
import { getDailyQuote } from '@api/quoteService';
import { DailyQuote } from '@store/quoteCache';
import { TarotCard } from '@components/TarotCard';
import { StarField } from '@components/StarField';
import { CountdownTimer } from '@components/CountdownTimer';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useUserProfileStore();
  const [quote, setQuote] = useState<DailyQuote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const zodiac = profile ? ZODIAC_SIGNS.find((z) => z.name === profile.zodiacSign) ?? ZODIAC_SIGNS[0] : null;

  const loadQuote = useCallback(async (force = false) => {
    if (!profile || !zodiac) return;
    setIsLoading(true);
    setError(null);
    try {
      const q = await getDailyQuote({ userName: profile.name, zodiacSign: profile.zodiacSign, zodiacElement: profile.zodiacElement, birthdate: profile.birthdate, forceRefresh: force });
      setQuote(q);
    } catch {
      setError('The stars are quiet right now. Try again in a moment.');
    } finally {
      setIsLoading(false);
    }
  }, [profile, zodiac]);

  useEffect(() => { loadQuote(); }, [loadQuote]);

  async function handleShare() {
    if (!quote) return;
    try {
      await Share.share({ message: `"${quote.text}"\n\n— ${profile?.name ?? ''} · ${profile?.zodiacSign ?? ''}\nCustom Affirmations` });
    } catch { Alert.alert('Could not share at this time.'); }
  }

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StarField />
      <LinearGradient colors={['#05050F', 'transparent', '#13102A']} style={StyleSheet.absoluteFillObject} locations={[0, 0.4, 1]} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.dateHeader}>
          <Text style={styles.dateText}>{today}</Text>
          {profile && zodiac && <Text style={styles.signText}>{zodiac.symbol} {profile.zodiacSign} · {zodiac.element}</Text>}
        </View>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.gold} />
            <Text style={styles.loadingText}>Reading the stars for {profile?.name}...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorSymbol}>✦</Text>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={() => loadQuote()} style={styles.retryButton}>
              <Text style={styles.retryText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : quote && zodiac ? (
          <View style={styles.cardContainer}>
            <TarotCard quote={quote.text} userName={profile?.name ?? ''} zodiac={zodiac} date={quote.date} onSharePress={handleShare} />
          </View>
        ) : null}
        {!isLoading && quote && <View style={styles.countdownContainer}><CountdownTimer /></View>}
        {!isLoading && quote && (
          <View style={styles.sourceTag}>
            <Text style={styles.sourceText}>
              {quote.source === 'horoscope' ? '✦ Cosmic · Personalized' : quote.source === 'affirmation' ? '✦ Inspired · Personalized' : '✦ Curated'}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05050F' },
  scroll: { flexGrow: 1, alignItems: 'center', paddingBottom: 40, paddingHorizontal: 20 },
  dateHeader: { alignItems: 'center', marginTop: 20, marginBottom: 32 },
  dateText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 13, color: Colors.textMuted, letterSpacing: 2, textTransform: 'uppercase' },
  signText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 16, color: Colors.gold, letterSpacing: 1.5, marginTop: 4 },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 80 },
  loadingText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 14, color: Colors.textSecondary, textAlign: 'center', letterSpacing: 0.5 },
  errorContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 80 },
  errorSymbol: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 32, color: Colors.goldDim },
  errorText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 15, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  retryButton: { borderWidth: 1, borderColor: Colors.goldDim, paddingHorizontal: 24, paddingVertical: 10, borderRadius: 20 },
  retryText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 13, color: Colors.gold, letterSpacing: 1 },
  cardContainer: { width: '100%', alignItems: 'center', marginBottom: 32 },
  countdownContainer: { marginBottom: 20 },
  sourceTag: { opacity: 0.5 },
  sourceText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 10, color: Colors.textMuted, letterSpacing: 2 },
});