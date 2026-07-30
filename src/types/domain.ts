export type Goal = 'recomposition' | 'muscle' | 'fat_loss' | 'performance';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'very_active';
export type TrainingEnv = 'gym' | 'home' | 'bodyweight';
export type TrainingExperience = 'beginner' | 'intermediate' | 'advanced';
export type DietaryPreference = 'omnivore' | 'vegetarian' | 'vegan' | 'pescatarian' | 'halal';
export type CoachingStyle = 'direct' | 'gentle' | 'data_driven';
export type Units = 'metric' | 'imperial';
export type ThemeMode = 'system' | 'light' | 'dark';
export type Language = 'en' | 'ar';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type Confidence = 'high' | 'medium' | 'low';

export interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface UserProfile {
  name: string;
  goal: Goal;
  heightCm: number;
  weightKg: number;
  goalWeightRangeKg: [number, number];
  activityLevel: ActivityLevel;
  trainingDaysPerWeek: number;
  trainingEnv: TrainingEnv;
  trainingExperience: TrainingExperience;
  dietaryPreferences: DietaryPreference[];
  allergies: string[];
  coachingStyle: CoachingStyle;
  memberSince: string;
}

export interface Ingredient {
  id: string;
  name: string;
  detail: string;
  quantity: string;
  icon: string;
}

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  loggedAt: string;
  imageUri?: string;
  calories: number;
  calorieRangeLow: number;
  calorieRangeHigh: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  method?: string;
  confidence: Confidence;
  confidenceNote?: string;
  ingredients: Ingredient[];
  coachNote?: string;
  source: 'scan' | 'manual' | 'seed';
}

export interface ExerciseSet {
  index: number;
  targetRepsLow: number;
  targetRepsHigh: number;
  weight: number;
  reps: number;
  completed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  sets: ExerciseSet[];
  restSeconds: number;
  unit: 'lbs' | 'kg';
  imageQuery: string;
}

export interface Workout {
  id: string;
  name: string;
  tag: string;
  durationMin: number;
  estCalories: number;
  exercises: Exercise[];
  imageQuery: string;
}

export interface DaySchedule {
  day: string;
  status: 'complete' | 'active' | 'upcoming' | 'rest';
  workoutId?: string;
}

export interface WorkoutSession {
  id: string;
  workoutId: string;
  workoutName: string;
  date: string;
  durationSec: number;
  totalVolume: number;
  setsCompleted: number;
  isPersonalRecord: boolean;
}

export interface PersonalRecord {
  exerciseName: string;
  weight: number;
  unit: 'lbs' | 'kg';
  delta: number;
  date: string;
}

export type CoachActionType =
  | 'add_meal'
  | 'move_workout'
  | 'replace_exercise'
  | 'update_target'
  | 'keep_target'
  | 'open_progress';

export interface CoachAction {
  type: CoachActionType;
  label: string;
  payload?: Record<string, unknown>;
}

export interface CoachRecipeCard {
  title: string;
  imageQuery: string;
  calories: number;
  protein: number;
  netCarbs: number;
}

export interface ChatMessage {
  id: string;
  role: 'coach' | 'user' | 'analysis';
  text: string;
  timestamp: string;
  recipe?: CoachRecipeCard;
  actions?: CoachAction[];
}

export interface MemoryFact {
  id: string;
  label: string;
  color: 'error' | 'coach' | 'brand';
  enabled: boolean;
}

export interface WeightEntry {
  date: string;
  kg: number;
}

export interface BodyMeasurements {
  waistCm: number;
  chestCm: number;
  bicepsCm: number;
  thighsCm: number;
  updatedAt: string;
}

export interface ProgressPhoto {
  id: string;
  date: string;
  weightKg: number;
  imageUri: string;
}

export type SubscriptionPlan = 'free' | 'premium_monthly' | 'premium_annual';

export interface MealAnalysisInput {
  imageUris: string[];
  mealType: MealType;
}

export interface MealAnalysisResult {
  name: string;
  method: string;
  calories: number;
  calorieRangeLow: number;
  calorieRangeHigh: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  confidence: Confidence;
  confidenceNote?: string;
  ingredients: Ingredient[];
  coachNote: string;
}
