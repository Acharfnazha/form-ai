import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ChatMessage, MemoryFact } from '@/types/domain';
import { seedMemory } from '@/data/seed';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'coach-welcome',
  role: 'coach',
  timestamp: new Date().toISOString(),
  text: 'Good morning. Based on your sleep quality and today’s schedule, I’ve prepared a high-protein breakfast suggestion to fuel your afternoon session.',
};

interface CoachState {
  messages: ChatMessage[];
  memory: MemoryFact[];
  dailyPriorityTitle: string;
  dailyPriorityBody: string;
  addMessage: (message: ChatMessage) => void;
  toggleMemoryFact: (id: string) => void;
  clearConversation: () => void;
}

export const useCoachStore = create<CoachState>()(
  persist(
    (set) => ({
      messages: [INITIAL_MESSAGE],
      memory: seedMemory,
      dailyPriorityTitle: 'Optimizing Neural Recovery',
      dailyPriorityBody:
        'Your recovery score is trending 12% below baseline. Shift today’s heavy lifts to tomorrow and focus on Zone 2 active recovery to prevent burnout.',
      addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
      toggleMemoryFact: (id) =>
        set((state) => ({
          memory: state.memory.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)),
        })),
      clearConversation: () => set({ messages: [INITIAL_MESSAGE] }),
    }),
    { name: 'formai/coach', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
