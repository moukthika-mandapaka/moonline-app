import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { msUntilMidnight, formatCountdown } from '../tasks/midnightRefresh';
import { Colors } from '../constants/theme';

export function CountdownTimer() {
  const [ms, setMs] = useState(msUntilMidnight());
  useEffect(() => {
    const interval = setInterval(() => setMs(msUntilMidnight()), 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Next card in</Text>
      <Text style={styles.timer}>{formatCountdown(ms)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  label: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 11, color: Colors.textMuted, letterSpacing: 2, marginBottom: 3 },
  timer: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 16, color: Colors.textSecondary, letterSpacing: 3 },
});
