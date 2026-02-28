import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useFonts, ViaodaLibre_400Regular } from '@expo-google-fonts/viaoda-libre';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useUserProfileStore } from '@store/userProfile';
import { registerMidnightRefresh } from '@tasks/midnightRefresh';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ ViaodaLibre_400Regular });
  const { profile, isLoading, loadProfile } = useUserProfileStore();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    loadProfile();
    registerMidnightRefresh();
  }, []);

  useEffect(() => {
    if (!fontsLoaded || isLoading) return;
    SplashScreen.hideAsync();

    const inOnboarding = segments[0] === 'onboarding';
    const inTabs = segments[0] === '(tabs)';

    if (!profile?.hasCompletedOnboarding && !inOnboarding) {
      router.replace('/onboarding');
    } else if (profile?.hasCompletedOnboarding && !inTabs) {
      router.replace('/(tabs)/');
    }
  }, [fontsLoaded, isLoading, profile]);

  if (!fontsLoaded || isLoading) return null;

  return (
    <>
      <StatusBar style="light" backgroundColor="#05050F" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#05050F' } }}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}