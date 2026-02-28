import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, TAROT_CARD_TITLES, ELEMENT_COLORS } from '../constants/theme';
import type { ZodiacSignData } from '../constants/theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.78;
const CARD_HEIGHT = CARD_WIDTH * 1.72;

interface TarotCardProps {
  quote: string;
  userName: string;
  zodiac: ZodiacSignData;
  date: string;
  onSharePress?: () => void;
}

function OrnamentCorner({ flip }: { flip?: boolean }) {
  const s = flip ? { transform: [{ scaleX: -1 as number }, { scaleY: -1 as number }] } : {};
  return (
    <View style={[styles.cornerContainer, s]}>
      <View style={styles.cornerLineH} />
      <View style={styles.cornerLineV} />
      <View style={styles.cornerDot} />
      <View style={styles.cornerInnerH} />
      <View style={styles.cornerInnerV} />
    </View>
  );
}

export function TarotCard({ quote, userName, zodiac, date, onSharePress }: TarotCardProps) {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const tiltAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const elementColors = ELEMENT_COLORS[zodiac.element];
  const cardTitle = TAROT_CARD_TITLES[zodiac.name] ?? `The ${zodiac.name}`;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
    ]).start();
    Animated.loop(Animated.sequence([
      Animated.timing(floatAnim, { toValue: -8, duration: 3000, useNativeDriver: true }),
      Animated.timing(floatAnim, { toValue: 0, duration: 3000, useNativeDriver: true }),
    ])).start();
    Animated.loop(Animated.sequence([
      Animated.timing(tiltAnim, { toValue: 1, duration: 4000, useNativeDriver: true }),
      Animated.timing(tiltAnim, { toValue: -1, duration: 4000, useNativeDriver: true }),
      Animated.timing(tiltAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
    ])).start();
  }, []);

  const rotate = tiltAnim.interpolate({ inputRange: [-1, 1], outputRange: ['-1.5deg', '1.5deg'] });
  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <Animated.View style={[styles.wrapper, { opacity: opacityAnim, transform: [{ translateY: floatAnim }, { rotate }, { scale: scaleAnim }] }]}>
      <View style={[styles.glow, { shadowColor: elementColors.primary }]} />
      <LinearGradient colors={['#13102A', '#0D0B22', '#0A0918']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
        <View style={[styles.outerBorder, { borderColor: Colors.goldDim }]}>
          <View style={[styles.innerBorder, { borderColor: Colors.gold }]}>
            <View style={[styles.corner, styles.topLeft]}><OrnamentCorner /></View>
            <View style={[styles.corner, styles.topRight]}><OrnamentCorner flip /></View>
            <View style={[styles.corner, styles.bottomLeft]}><OrnamentCorner flip /></View>
            <View style={[styles.corner, styles.bottomRight]}><OrnamentCorner /></View>
            <View style={styles.topSection}>
              <View style={[styles.elementBadge, { borderColor: elementColors.primary }]}>
                <Text style={[styles.elementText, { color: elementColors.primary }]}>{zodiac.element.toUpperCase()}</Text>
              </View>
              <Text style={styles.cardTitle}>{cardTitle}</Text>
              <View style={styles.topDivider}>
                <View style={[styles.dividerLine, { backgroundColor: Colors.goldDim }]} />
                <Text style={styles.zodiacSymbol}>{zodiac.symbol}</Text>
                <View style={[styles.dividerLine, { backgroundColor: Colors.goldDim }]} />
              </View>
            </View>
            <View style={styles.quoteSection}>
              <Text style={styles.openQuote}>"</Text>
              <Text style={styles.quoteText}>{quote}</Text>
              <Text style={styles.closeQuote}>"</Text>
            </View>
            <View style={styles.bottomSection}>
              <View style={styles.bottomDivider}>
                <View style={[styles.dividerLine, { backgroundColor: Colors.goldDim }]} />
                <View style={styles.starDot} />
                <View style={[styles.dividerLine, { backgroundColor: Colors.goldDim }]} />
              </View>
              <Text style={styles.userName}>{userName}</Text>
              <Text style={styles.dateText}>{formattedDate}</Text>
              <Text style={styles.zodiacName}>{zodiac.name} {zodiac.symbol}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>
      {onSharePress && (
        <TouchableOpacity style={styles.shareButton} onPress={onSharePress} activeOpacity={0.8}>
          <LinearGradient colors={[Colors.goldDim, Colors.gold]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.shareGradient}>
            <Text style={styles.shareText}>✦ Share Card</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: CARD_WIDTH, alignItems: 'center' },
  glow: { position: 'absolute', width: CARD_WIDTH + 20, height: CARD_HEIGHT + 20, borderRadius: 20, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 30, elevation: 20, backgroundColor: 'transparent' },
  card: { width: CARD_WIDTH, height: CARD_HEIGHT, borderRadius: 16, overflow: 'hidden' },
  outerBorder: { flex: 1, margin: 8, borderWidth: 1, borderRadius: 10 },
  innerBorder: { flex: 1, margin: 5, borderWidth: 1, borderRadius: 7, paddingHorizontal: 16, paddingVertical: 14 },
  corner: { position: 'absolute', width: 24, height: 24 },
  topLeft: { top: 4, left: 4 }, topRight: { top: 4, right: 4 }, bottomLeft: { bottom: 4, left: 4 }, bottomRight: { bottom: 4, right: 4 },
  cornerContainer: { width: 24, height: 24 },
  cornerLineH: { position: 'absolute', top: 0, left: 0, width: 16, height: 1, backgroundColor: Colors.gold },
  cornerLineV: { position: 'absolute', top: 0, left: 0, width: 1, height: 16, backgroundColor: Colors.gold },
  cornerDot: { position: 'absolute', top: 3, left: 3, width: 3, height: 3, borderRadius: 1.5, backgroundColor: Colors.goldLight },
  cornerInnerH: { position: 'absolute', top: 5, left: 5, width: 8, height: 0.5, backgroundColor: Colors.goldDim },
  cornerInnerV: { position: 'absolute', top: 5, left: 5, width: 0.5, height: 8, backgroundColor: Colors.goldDim },
  topSection: { alignItems: 'center', paddingBottom: 12 },
  elementBadge: { borderWidth: 1, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2, marginBottom: 8 },
  elementText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 9, letterSpacing: 3 },
  cardTitle: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 17, color: Colors.goldLight, textAlign: 'center', letterSpacing: 0.5, marginBottom: 10 },
  topDivider: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  dividerLine: { flex: 1, height: 0.5 },
  zodiacSymbol: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 16, color: Colors.gold, marginHorizontal: 10 },
  quoteSection: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 8 },
  openQuote: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 36, color: Colors.goldDim, lineHeight: 28, alignSelf: 'flex-start', marginLeft: 8 },
  quoteText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 15, color: Colors.textPrimary, textAlign: 'center', lineHeight: 24, letterSpacing: 0.6, paddingHorizontal: 4 },
  closeQuote: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 36, color: Colors.goldDim, lineHeight: 28, alignSelf: 'flex-end', marginRight: 8 },
  bottomSection: { alignItems: 'center', paddingTop: 12 },
  bottomDivider: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 10 },
  starDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.gold, marginHorizontal: 10 },
  userName: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 13, color: Colors.gold, letterSpacing: 2, marginBottom: 3 },
  dateText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 10, color: Colors.textMuted, letterSpacing: 1, marginBottom: 4 },
  zodiacName: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 11, color: Colors.textSecondary, letterSpacing: 1.5 },
  shareButton: { marginTop: 28, borderRadius: 30, overflow: 'hidden' },
  shareGradient: { paddingHorizontal: 32, paddingVertical: 12, borderRadius: 30 },
  shareText: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 14, color: '#05050F', letterSpacing: 1.5 },
});