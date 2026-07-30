import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Meal } from '@/types/domain';
import { seedMeals } from '@/data/seed';

interface NutritionState {
  meals: Meal[];
  waterMl: number;
  waterTargetMl: number;
  addMeal: (meal: Meal) => void;
  removeMeal: (id: string) => void;
  updateMeal: (id: string, partial: Partial<Meal>) => void;
  addWater: (ml: number) => void;
  resetToday: () => void;
}

function isToday(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

export const useNutritionStore = create<NutritionState>()(
  persist(
    (set) => ({
      meals: seedMeals,
      waterMl: 1800,
      waterTargetMl: 3500,
      addMeal: (meal) => set((state) => ({ meals: [meal, ...state.meals] })),
      removeMeal: (id) => set((state) => ({ meals: state.meals.filter((m) => m.id !== id) })),
      updateMeal: (id, partial) =>
        set((state) => ({
          meals: state.meals.map((m) => (m.id === id ? { ...m, ...partial } : m)),
        })),
      addWater: (ml) => set((state) => ({ waterMl: Math.max(0, state.waterMl + ml) })),
      resetToday: () => set({ meals: seedMeals, waterMl: 1800 }),
    }),
    { name: 'formai/nutrition', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

export function selectTodayMeals(meals: Meal[]): Meal[] {
  return meals.filter((m) => isToday(m.loggedAt)).sort((a, b) => (a.loggedAt < b.loggedAt ? 1 : -1));
}

export function selectTodayTotals(meals: Meal[]) {
  const todayMeals = selectTodayMeals(meals);
  return todayMeals.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      carbs: acc.carbs + m.carbs,
      fat: acc.fat + m.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
}
