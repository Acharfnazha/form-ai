import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MacroTargets, UserProfile } from '@/types/domain';
import { seedProfile, seedTargets } from '@/data/seed';

function computeTargets(profile: UserProfile): MacroTargets {
  // Mifflin-St Jeor (assumes male coefficients as a reasonable default for the demo
  // profile) + activity multiplier, then a goal-based calorie adjustment.
  const age = 30;
  const bmr = 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * age + 5;
  const activityMultiplier = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very_active: 1.725,
  }[profile.activityLevel];
  const maintenance = bmr * activityMultiplier;
  const goalAdjustment = {
    recomposition: -0.1,
    fat_loss: -0.2,
    muscle: 0.1,
    performance: 0,
  }[profile.goal];
  const calories = Math.round((maintenance * (1 + goalAdjustment)) / 10) * 10;
  const protein = Math.round(profile.weightKg * 2);
  const fat = Math.round((calories * 0.28) / 9);
  const carbs = Math.round((calories - protein * 4 - fat * 9) / 4);
  return { calories, protein, carbs, fat: Math.max(fat, 40) };
}

interface ProfileState {
  profile: UserProfile;
  targets: MacroTargets;
  updateProfile: (partial: Partial<UserProfile>) => void;
  recalculateTargets: () => void;
  setTargets: (targets: MacroTargets) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      profile: seedProfile,
      targets: seedTargets,
      updateProfile: (partial) => set((state) => ({ profile: { ...state.profile, ...partial } })),
      recalculateTargets: () => set({ targets: computeTargets(get().profile) }),
      setTargets: (targets) => set({ targets }),
    }),
    { name: 'formai/profile', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
