import { demoImages } from './images';
import type {
  BodyMeasurements,
  DaySchedule,
  Meal,
  MemoryFact,
  PersonalRecord,
  UserProfile,
  WeightEntry,
  Workout,
} from '@/types/domain';

export const seedProfile: UserProfile = {
  name: 'Alex',
  goal: 'recomposition',
  heightCm: 178,
  weightKg: 82.4,
  goalWeightRangeKg: [77, 79],
  activityLevel: 'moderate',
  trainingDaysPerWeek: 4,
  trainingEnv: 'gym',
  trainingExperience: 'advanced',
  dietaryPreferences: ['omnivore'],
  allergies: ['Dairy'],
  coachingStyle: 'direct',
  memberSince: '2023',
};

export const seedTargets = {
  calories: 2250,
  protein: 165,
  carbs: 235,
  fat: 72,
};

function hoursAgoIso(hours: number) {
  const d = new Date();
  d.setHours(d.getHours() - hours, d.getMinutes(), 0, 0);
  return d.toISOString();
}

export const seedMeals: Meal[] = [
  {
    id: 'seed-breakfast',
    name: 'Greek Yogurt Bowl',
    type: 'breakfast',
    loggedAt: hoursAgoIso(6),
    imageUri: demoImages.mealGreekYogurt,
    calories: 485,
    calorieRangeLow: 460,
    calorieRangeHigh: 510,
    protein: 32,
    carbs: 58,
    fat: 14,
    fiber: 6,
    method: 'Assembled',
    confidence: 'high',
    ingredients: [
      { id: 'i1', name: 'Greek yogurt', detail: 'Plain, 2%', quantity: '250g', icon: 'icecream' },
      { id: 'i2', name: 'Mixed berries', detail: 'Fresh', quantity: '80g', icon: 'nutrition' },
      { id: 'i3', name: 'Granola', detail: 'Honey oat', quantity: '30g', icon: 'grain' },
      { id: 'i4', name: 'Honey', detail: 'Drizzle', quantity: '1 tsp', icon: 'water_drop' },
    ],
    coachNote: 'Solid protein start — pairs well with today’s training session.',
    source: 'seed',
  },
  {
    id: 'seed-lunch',
    name: 'Grilled Chicken & Rice',
    type: 'lunch',
    loggedAt: hoursAgoIso(1.5),
    imageUri: demoImages.mealGrilledChickenRice,
    calories: 680,
    calorieRangeLow: 650,
    calorieRangeHigh: 710,
    protein: 54,
    carbs: 73,
    fat: 20,
    fiber: 4,
    method: 'Grilled',
    confidence: 'medium',
    confidenceNote: 'Amount of olive oil not fully visible',
    ingredients: [
      { id: 'i5', name: 'Chicken breast', detail: 'Grilled, skinless', quantity: '180g', icon: 'kettle' },
      { id: 'i6', name: 'White rice', detail: 'Steamed', quantity: '1.5 cups', icon: 'grain' },
      { id: 'i7', name: 'Olive oil', detail: 'Cooking oil', quantity: '1 tbsp', icon: 'oil_barrel' },
    ],
    coachNote:
      'Perfect post-workout lunch to reach your protein goal. The carb ratio is ideal for glycogen replenishment.',
    source: 'scan',
  },
];

export const seedWorkout: Workout = {
  id: 'upper-body-a',
  name: 'Upper Body A: Power',
  tag: 'STRENGTH',
  durationMin: 55,
  estCalories: 420,
  imageQuery: 'home gym dumbbells',
  exercises: [
    {
      id: 'bench-press',
      name: 'Bench Press',
      unit: 'lbs',
      restSeconds: 90,
      imageQuery: 'barbell bench press',
      sets: [
        { index: 1, targetRepsLow: 8, targetRepsHigh: 10, weight: 185, reps: 8, completed: false },
        { index: 2, targetRepsLow: 8, targetRepsHigh: 10, weight: 185, reps: 8, completed: false },
        { index: 3, targetRepsLow: 8, targetRepsHigh: 10, weight: 185, reps: 8, completed: false },
        { index: 4, targetRepsLow: 8, targetRepsHigh: 10, weight: 185, reps: 8, completed: false },
      ],
    },
    {
      id: 'overhead-press',
      name: 'Overhead Press',
      unit: 'lbs',
      restSeconds: 75,
      imageQuery: 'standing overhead press',
      sets: [
        { index: 1, targetRepsLow: 6, targetRepsHigh: 8, weight: 115, reps: 6, completed: false },
        { index: 2, targetRepsLow: 6, targetRepsHigh: 8, weight: 115, reps: 6, completed: false },
        { index: 3, targetRepsLow: 6, targetRepsHigh: 8, weight: 115, reps: 6, completed: false },
      ],
    },
    {
      id: 'lat-pulldown',
      name: 'Lat Pulldown',
      unit: 'lbs',
      restSeconds: 60,
      imageQuery: 'cable lat pulldown',
      sets: [
        { index: 1, targetRepsLow: 10, targetRepsHigh: 12, weight: 140, reps: 10, completed: false },
        { index: 2, targetRepsLow: 10, targetRepsHigh: 12, weight: 140, reps: 10, completed: false },
        { index: 3, targetRepsLow: 10, targetRepsHigh: 12, weight: 140, reps: 10, completed: false },
      ],
    },
    {
      id: 'incline-db-press',
      name: 'Incline Dumbbell Press',
      unit: 'lbs',
      restSeconds: 75,
      imageQuery: 'incline dumbbell press',
      sets: [
        { index: 1, targetRepsLow: 8, targetRepsHigh: 10, weight: 65, reps: 8, completed: false },
        { index: 2, targetRepsLow: 8, targetRepsHigh: 10, weight: 65, reps: 8, completed: false },
        { index: 3, targetRepsLow: 8, targetRepsHigh: 10, weight: 65, reps: 8, completed: false },
      ],
    },
  ],
};

export const seedRestWorkout: Workout = {
  id: 'lower-body-power',
  name: 'Lower Body: Power',
  tag: 'STRENGTH',
  durationMin: 50,
  estCalories: 460,
  imageQuery: 'squat rack gym',
  exercises: [
    {
      id: 'back-squat',
      name: 'Back Squat',
      unit: 'lbs',
      restSeconds: 120,
      imageQuery: 'barbell back squat',
      sets: [
        { index: 1, targetRepsLow: 6, targetRepsHigh: 8, weight: 225, reps: 6, completed: false },
        { index: 2, targetRepsLow: 6, targetRepsHigh: 8, weight: 225, reps: 6, completed: false },
        { index: 3, targetRepsLow: 6, targetRepsHigh: 8, weight: 225, reps: 6, completed: false },
      ],
    },
  ],
};

export const seedWeeklySchedule: DaySchedule[] = [
  { day: 'MON', status: 'complete', workoutId: 'upper-body-a' },
  { day: 'TUE', status: 'complete', workoutId: 'lower-body-power' },
  { day: 'WED', status: 'active', workoutId: 'upper-body-a' },
  { day: 'THU', status: 'upcoming', workoutId: 'lower-body-power' },
  { day: 'FRI', status: 'upcoming', workoutId: 'upper-body-a' },
  { day: 'SAT', status: 'rest' },
  { day: 'SUN', status: 'rest' },
];

export const seedPersonalRecords: PersonalRecord[] = [
  { exerciseName: 'Bench Press', weight: 225, unit: 'lbs', delta: 5, date: hoursAgoIso(96) },
  { exerciseName: 'Back Squat', weight: 315, unit: 'lbs', delta: 10, date: hoursAgoIso(240) },
];

export const seedWeightHistory: WeightEntry[] = [
  { date: '2026-06-01', kg: 84.6 },
  { date: '2026-06-08', kg: 84.0 },
  { date: '2026-06-15', kg: 83.6 },
  { date: '2026-06-22', kg: 83.4 },
  { date: '2026-06-29', kg: 83.1 },
  { date: '2026-07-13', kg: 82.9 },
  { date: '2026-07-20', kg: 82.6 },
  { date: '2026-07-27', kg: 82.4 },
];

export const seedMeasurements: BodyMeasurements = {
  waistCm: 81.5,
  chestCm: 104.2,
  bicepsCm: 41.8,
  thighsCm: 62.1,
  updatedAt: '2026-07-27',
};

export const seedPhotos = [
  { id: 'p1', date: 'Nov 24', weightKg: 82.4, imageUri: demoImages.progressPhoto1 },
  { id: 'p2', date: 'Nov 10', weightKg: 83.1, imageUri: demoImages.progressPhoto2 },
];

export const seedMemory: MemoryFact[] = [
  { id: 'm1', label: 'Dairy allergy', color: 'error', enabled: true },
  { id: 'm2', label: 'Train at 6 PM', color: 'coach', enabled: true },
  { id: 'm3', label: 'Knees fatigue early', color: 'brand', enabled: true },
];
