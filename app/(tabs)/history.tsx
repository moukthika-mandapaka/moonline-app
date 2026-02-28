import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, ZODIAC_SIGNS } from '@constants/theme';
import { getQuoteHistory, DailyQuote } from '@store/quoteCache';
import { StarField } from '@components/StarField';

function HistoryCard({ item }: { item: DailyQuote }) {
  const zodiac = ZODIAC_SIGNS.find((z) => z.name === item.zodiacSign);
  const date = new Date(item.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  return (
    <View style={styles.card}>
      <LinearGradient colors={['#13102A', '#0D0B22']} style={styles.cardGradient}>
        <View style={styles.cardInner}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardZodiac}>{zodiac?.symbol} {item.zodiacSign}</Text>
            <Text style={styles.cardDate}>{date}</Text>
          </View>
          <View style={styles.cardDivider} />
          <Text style={styles.cardQuote}>"{item.text}"</Text>
          <View style={styles.cardFooter}>
            <Text style={styles.cardUser}>— {item.userName}</Text>
            <Text style={styles.cardSource}>{item.source === 'horoscope' ? '✦ Cosmic' : item.source === 'affirmation' ? '✦ Inspired' : '✦ Curated'}</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const [history, setHistory] = useState<DailyQuote[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => { getQuoteHistory().then((h) => { setHistory(h); setIsLoading(false); }); }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StarField />
      <LinearGradient colors={['#05050F', 'transparent']} style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120 }} />
      <View style={styles.header}>
        <Text style={styles.title}>Past Cards</Text>
        <Text style={styles.subtitle}>Your cosmic archive</Text>
      </View>
      {isLoading ? (
        <View style={styles.loading}><ActivityIndicator color={Colors.gold} /></View>
      ) : history.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptySymbol}>☽</Text>
          <Text style={styles.emptyText}>Your history will appear here after your first day.</Text>
        </View>
      ) : (
        <FlatList data={history} keyExtractor={(item) => item.date} renderItem={({ item }) => <HistoryCard item={item} />} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05050F' },
  header: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 20, paddingBottom: 24 },
  title: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 26, color: Colors.goldLight, letterSpacing: 1 },
  subtitle: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 12, color: Colors.textMuted, letterSpacing: 3, marginTop: 4 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptySymbol: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 40, color: Colors.goldDim, marginBottom: 16 },
  emptyText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 15, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  list: { paddingHorizontal: 20, paddingBottom: 40, gap: 16 },
  card: { borderRadius: 14, overflow: 'hidden', elevation: 4 },
  cardGradient: { borderRadius: 14 },
  cardInner: { margin: 1, borderRadius: 13, borderWidth: 1, borderColor: '#2E2558', padding: 18 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardZodiac: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 14, color: Colors.gold, letterSpacing: 1 },
  cardDate: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 11, color: Colors.textMuted, letterSpacing: 0.5 },
  cardDivider: { height: 1, backgroundColor: '#2E2558', marginVertical: 12 },
  cardQuote: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 14, color: Colors.textPrimary, lineHeight: 22, letterSpacing: 0.3 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  cardUser: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 12, color: Colors.textSecondary },
  cardSource: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 10, color: Colors.textMuted, letterSpacing: 1.5 },
});