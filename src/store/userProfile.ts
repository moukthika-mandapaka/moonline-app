import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserProfile {
  name: string;
  birthdate: string;
  zodiacSign: string;
  zodiacSymbol: string;
  zodiacElement: string;
  hasCompletedOnboarding: boolean;
}

interface UserProfileStore {
  profile: UserProfile | null;
  isLoading: boolean;
  setProfile: (profile: UserProfile) => Promise<void>;
  loadProfile: () => Promise<void>;
  clearProfile: () => Promise<void>;
}

const PROFILE_KEY = '@custom_affirmations/user_profile';

export const useUserProfileStore = create<UserProfileStore>((set) => ({
  profile: null,
  isLoading: true,
  setProfile: async (profile) => {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    set({ profile });
  },
  loadProfile: async () => {
    try {
      const raw = await AsyncStorage.getItem(PROFILE_KEY);
      const profile = raw ? JSON.parse(raw) as UserProfile : null;
      set({ profile, isLoading: false });
    } catch { set({ profile: null, isLoading: false }); }
  },
  clearProfile: async () => {
    await AsyncStorage.removeItem(PROFILE_KEY);
    set({ profile: null });
  },
}));
