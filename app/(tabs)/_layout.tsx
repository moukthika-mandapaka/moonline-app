import { Tabs } from 'expo-router';
import { Text, StyleSheet } from 'react-native';
import { Colors } from '@constants/theme';

function TabIcon({ symbol, focused }: { symbol: string; focused: boolean }) {
  return <Text style={[styles.icon, focused && styles.iconActive]}>{symbol}</Text>;
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#0A0818', borderTopColor: '#2E2558', borderTopWidth: 1, height: 70, paddingBottom: 12 }, tabBarActiveTintColor: Colors.gold, tabBarInactiveTintColor: Colors.textMuted, tabBarLabelStyle: { fontFamily: 'ViaodaLibre_400Regular', fontSize: 11, letterSpacing: 1 } }}>
      <Tabs.Screen name="index" options={{ title: 'Today', tabBarIcon: ({ focused }) => <TabIcon symbol="✦" focused={focused} /> }} />
      <Tabs.Screen name="history" options={{ title: 'History', tabBarIcon: ({ focused }) => <TabIcon symbol="☽" focused={focused} /> }} />
      <Tabs.Screen name="widget-setup" options={{ href: null }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ focused }) => <TabIcon symbol="◎" focused={focused} /> }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: { fontSize: 18, color: Colors.textMuted },
  iconActive: { color: Colors.gold },
});