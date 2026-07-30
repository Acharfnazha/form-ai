import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { DaySchedule, PersonalRecord, Workout, WorkoutSession } from '@/types/domain';
import {
  seedPersonalRecords,
  seedRestWorkout,
  seedWeeklySchedule,
  seedWorkout,
} from '@/data/seed';

interface ActiveWorkout {
  workout: Workout;
  startedAt: string;
  currentExerciseIndex: number;
}

interface TrainingState {
  programName: string;
  currentWeek: number;
  totalWeeks: number;
  recoveryScore: number;
  sorenessLabel: string;
  weeklySchedule: DaySchedule[];
  workoutsById: Record<string, Workout>;
  workoutHistory: WorkoutSession[];
  personalRecords: PersonalRecord[];
  activeWorkout: ActiveWorkout | null;

  startWorkout: (workoutId: string) => void;
  setInputForSet: (exerciseId: string, setIndex: number, field: 'weight' | 'reps', value: number) => void;
  completeSet: (exerciseId: string, setIndex: number) => void;
  addSet: (exerciseId: string) => void;
  replaceExercise: (exerciseId: string, newName: string) => void;
  goToExercise: (index: number) => void;
  finishWorkout: () => WorkoutSession | null;
  abandonWorkout: () => void;
  moveTodayWorkout: (days: number) => void;
}

export const useTrainingStore = create<TrainingState>()(
  persist(
    (set, get) => ({
      programName: 'Body Recomposition',
      currentWeek: 4,
      totalWeeks: 12,
      recoveryScore: 84,
      sorenessLabel: 'Shoulders: Moderate',
      weeklySchedule: seedWeeklySchedule,
      workoutsById: { [seedWorkout.id]: seedWorkout, [seedRestWorkout.id]: seedRestWorkout },
      workoutHistory: [],
      personalRecords: seedPersonalRecords,
      activeWorkout: null,

      startWorkout: (workoutId) => {
        const template = get().workoutsById[workoutId];
        if (!template) return;
        const workoutCopy: Workout = JSON.parse(JSON.stringify(template));
        set({
          activeWorkout: {
            workout: workoutCopy,
            startedAt: new Date().toISOString(),
            currentExerciseIndex: 0,
          },
        });
      },

      setInputForSet: (exerciseId, setIndex, field, value) =>
        set((state) => {
          if (!state.activeWorkout) return state;
          const workout = { ...state.activeWorkout.workout };
          workout.exercises = workout.exercises.map((ex) =>
            ex.id === exerciseId
              ? {
                  ...ex,
                  sets: ex.sets.map((s) => (s.index === setIndex ? { ...s, [field]: value } : s)),
                }
              : ex,
          );
          return { activeWorkout: { ...state.activeWorkout, workout } };
        }),

      completeSet: (exerciseId, setIndex) =>
        set((state) => {
          if (!state.activeWorkout) return state;
          const workout = { ...state.activeWorkout.workout };
          workout.exercises = workout.exercises.map((ex) =>
            ex.id === exerciseId
              ? { ...ex, sets: ex.sets.map((s) => (s.index === setIndex ? { ...s, completed: true } : s)) }
              : ex,
          );
          return { activeWorkout: { ...state.activeWorkout, workout } };
        }),

      addSet: (exerciseId) =>
        set((state) => {
          if (!state.activeWorkout) return state;
          const workout = { ...state.activeWorkout.workout };
          workout.exercises = workout.exercises.map((ex) => {
            if (ex.id !== exerciseId) return ex;
            const last = ex.sets[ex.sets.length - 1];
            return {
              ...ex,
              sets: [
                ...ex.sets,
                { ...last, index: last.index + 1, completed: false },
              ],
            };
          });
          return { activeWorkout: { ...state.activeWorkout, workout } };
        }),

      replaceExercise: (exerciseId, newName) =>
        set((state) => {
          if (!state.activeWorkout) return state;
          const workout = { ...state.activeWorkout.workout };
          workout.exercises = workout.exercises.map((ex) =>
            ex.id === exerciseId ? { ...ex, name: newName } : ex,
          );
          return { activeWorkout: { ...state.activeWorkout, workout } };
        }),

      goToExercise: (index) =>
        set((state) =>
          state.activeWorkout
            ? { activeWorkout: { ...state.activeWorkout, currentExerciseIndex: index } }
            : state,
        ),

      finishWorkout: () => {
        const active = get().activeWorkout;
        if (!active) return null;
        const completedSets = active.workout.exercises.flatMap((ex) => ex.sets.filter((s) => s.completed));
        const totalVolume = completedSets.reduce((sum, s) => sum + s.weight * s.reps, 0);
        const durationSec = Math.max(1, Math.round((Date.now() - new Date(active.startedAt).getTime()) / 1000));

        const existingPr = get().personalRecords.find(
          (pr) => pr.exerciseName === active.workout.exercises[0]?.name,
        );
        const topSet = completedSets.reduce(
          (max, s) => (s.weight > max ? s.weight : max),
          0,
        );
        const isPersonalRecord = !!existingPr && topSet > existingPr.weight;

        const session: WorkoutSession = {
          id: `session-${Date.now()}`,
          workoutId: active.workout.id,
          workoutName: active.workout.name,
          date: new Date().toISOString(),
          durationSec,
          totalVolume,
          setsCompleted: completedSets.length,
          isPersonalRecord,
        };

        set((state) => ({
          workoutHistory: [session, ...state.workoutHistory],
          activeWorkout: null,
          personalRecords: isPersonalRecord
            ? state.personalRecords.map((pr) =>
                pr.exerciseName === active.workout.exercises[0]?.name
                  ? { ...pr, weight: topSet, delta: topSet - pr.weight, date: session.date }
                  : pr,
              )
            : state.personalRecords,
          weeklySchedule: state.weeklySchedule.map((d) =>
            d.status === 'active' ? { ...d, status: 'complete' } : d,
          ),
        }));

        return session;
      },

      abandonWorkout: () => set({ activeWorkout: null }),

      moveTodayWorkout: (days) =>
        set((state) => {
          const schedule = [...state.weeklySchedule];
          const activeIdx = schedule.findIndex((d) => d.status === 'active');
          if (activeIdx === -1) return state;
          const targetIdx = Math.min(schedule.length - 1, activeIdx + days);
          const moved = { ...schedule[activeIdx], status: 'upcoming' as const };
          schedule[activeIdx] = { ...schedule[activeIdx], status: 'rest', workoutId: undefined };
          schedule[targetIdx] = { ...schedule[targetIdx], status: 'active', workoutId: moved.workoutId };
          return { weeklySchedule: schedule };
        }),
    }),
    {
      name: 'formai/training',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        ...state,
        activeWorkout: state.activeWorkout,
      }),
    },
  ),
);
