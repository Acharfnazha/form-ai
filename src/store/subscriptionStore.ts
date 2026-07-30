import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SubscriptionPlan } from '@/types/domain';

interface SubscriptionState {
  plan: SubscriptionPlan;
  trialEligible: boolean;
  setPlan: (plan: SubscriptionPlan) => void;
  setTrialEligible: (value: boolean) => void;
}

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set) => ({
      plan: 'free',
      trialEligible: true,
      setPlan: (plan) => set({ plan }),
      setTrialEligible: (value) => set({ trialEligible: value }),
    }),
    { name: 'formai/subscription', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

export const FREE_SCAN_LIMIT = 5;
