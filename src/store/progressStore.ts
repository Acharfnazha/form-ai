import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { BodyMeasurements, ProgressPhoto, WeightEntry } from '@/types/domain';
import { seedMeasurements, seedPhotos, seedWeightHistory } from '@/data/seed';

export type DateRange = '7d' | '30d' | '3m' | '6m' | '1y';

interface ProgressState {
  weightHistory: WeightEntry[];
  measurements: BodyMeasurements;
  photos: ProgressPhoto[];
  selectedRange: DateRange;
  setRange: (range: DateRange) => void;
  addWeightEntry: (entry: WeightEntry) => void;
  updateMeasurements: (partial: Partial<BodyMeasurements>) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      weightHistory: seedWeightHistory,
      measurements: seedMeasurements,
      photos: seedPhotos,
      selectedRange: '7d',
      setRange: (range) => set({ selectedRange: range }),
      addWeightEntry: (entry) => set((state) => ({ weightHistory: [...state.weightHistory, entry] })),
      updateMeasurements: (partial) =>
        set((state) => ({
          measurements: { ...state.measurements, ...partial, updatedAt: new Date().toISOString() },
        })),
    }),
    { name: 'formai/progress', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
