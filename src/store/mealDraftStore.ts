import { create } from 'zustand';
import type { MealAnalysisResult, MealType } from '@/types/domain';

// Ephemeral (non-persisted) bridge between the Scan flow and the Meal Result screen —
// avoids serializing photo URIs / analysis payloads through router params.
interface MealDraftState {
  imageUris: string[];
  mealType: MealType;
  result: MealAnalysisResult | null;
  status: 'idle' | 'analyzing' | 'done' | 'error';
  setCapture: (imageUris: string[], mealType: MealType) => void;
  setStatus: (status: MealDraftState['status']) => void;
  setResult: (result: MealAnalysisResult) => void;
  updateResult: (partial: Partial<MealAnalysisResult>) => void;
  reset: () => void;
}

export const useMealDraftStore = create<MealDraftState>((set) => ({
  imageUris: [],
  mealType: 'lunch',
  result: null,
  status: 'idle',
  setCapture: (imageUris, mealType) => set({ imageUris, mealType, status: 'idle', result: null }),
  setStatus: (status) => set({ status }),
  setResult: (result) => set({ result, status: 'done' }),
  updateResult: (partial) => set((state) => (state.result ? { result: { ...state.result, ...partial } } : state)),
  reset: () => set({ imageUris: [], result: null, status: 'idle' }),
}));
