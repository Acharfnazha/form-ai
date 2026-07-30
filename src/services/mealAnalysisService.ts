import type { MealAnalysisInput, MealAnalysisResult, MealType } from '@/types/domain';

export interface MealAnalysisService {
  analyzeMeal(input: MealAnalysisInput): Promise<MealAnalysisResult>;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function jitter(value: number, pct = 0.06) {
  const delta = value * pct;
  return Math.round(value + (Math.random() * 2 - 1) * delta);
}

const LIBRARY: Record<MealType, MealAnalysisResult[]> = {
  breakfast: [
    {
      name: 'Avocado & Egg Toast',
      method: 'Pan-fried',
      calories: 420,
      calorieRangeLow: 390,
      calorieRangeHigh: 450,
      protein: 22,
      carbs: 38,
      fat: 21,
      fiber: 8,
      confidence: 'high',
      ingredients: [
        { id: 'a1', name: 'Sourdough toast', detail: '2 slices', quantity: '90g', icon: 'bakery_dining' },
        { id: 'a2', name: 'Avocado', detail: 'Sliced', quantity: '1/2', icon: 'nutrition' },
        { id: 'a3', name: 'Eggs', detail: 'Fried', quantity: '2', icon: 'egg' },
      ],
      coachNote: 'Good balance of healthy fats and protein to start the day steady.',
    },
    {
      name: 'Protein Oatmeal',
      method: 'Stovetop',
      calories: 380,
      calorieRangeLow: 350,
      calorieRangeHigh: 410,
      protein: 28,
      carbs: 48,
      fat: 9,
      fiber: 7,
      confidence: 'high',
      ingredients: [
        { id: 'b1', name: 'Rolled oats', detail: 'Cooked', quantity: '60g', icon: 'grain' },
        { id: 'b2', name: 'Protein powder', detail: 'Whey, vanilla', quantity: '1 scoop', icon: 'icecream' },
        { id: 'b3', name: 'Banana', detail: 'Sliced', quantity: '1', icon: 'nutrition' },
      ],
      coachNote: 'Slow-digesting carbs here will hold you steady until lunch.',
    },
  ],
  lunch: [
    {
      name: 'Grilled Chicken & Rice',
      method: 'Grilled',
      calories: 680,
      calorieRangeLow: 650,
      calorieRangeHigh: 710,
      protein: 54,
      carbs: 73,
      fat: 20,
      fiber: 4,
      confidence: 'medium',
      confidenceNote: 'Amount of olive oil not fully visible',
      ingredients: [
        { id: 'c1', name: 'Chicken breast', detail: 'Grilled, skinless', quantity: '180g', icon: 'kettle' },
        { id: 'c2', name: 'White rice', detail: 'Steamed', quantity: '1.5 cups', icon: 'grain' },
        { id: 'c3', name: 'Olive oil', detail: 'Cooking oil', quantity: '1 tbsp', icon: 'oil_barrel' },
      ],
      coachNote: 'Perfect post-workout lunch — the carb ratio supports glycogen replenishment.',
    },
    {
      name: 'Steak Burrito Bowl',
      method: 'Grilled',
      calories: 720,
      calorieRangeLow: 680,
      calorieRangeHigh: 760,
      protein: 48,
      carbs: 68,
      fat: 27,
      fiber: 9,
      confidence: 'medium',
      confidenceNote: 'Cheese and sauce quantity estimated',
      ingredients: [
        { id: 'd1', name: 'Grilled steak', detail: 'Sliced', quantity: '150g', icon: 'kettle' },
        { id: 'd2', name: 'Brown rice', detail: '', quantity: '1 cup', icon: 'grain' },
        { id: 'd3', name: 'Black beans', detail: '', quantity: '1/2 cup', icon: 'nutrition' },
        { id: 'd4', name: 'Shredded cheese', detail: '', quantity: '30g', icon: 'icecream' },
      ],
      coachNote: 'Hearty option — count this against your evening carbs to stay on target.',
    },
  ],
  dinner: [
    {
      name: 'Salmon & Asparagus',
      method: 'Baked',
      calories: 560,
      calorieRangeLow: 530,
      calorieRangeHigh: 590,
      protein: 42,
      carbs: 22,
      fat: 30,
      fiber: 6,
      confidence: 'high',
      ingredients: [
        { id: 'e1', name: 'Salmon fillet', detail: 'Baked', quantity: '170g', icon: 'set_meal' },
        { id: 'e2', name: 'Asparagus', detail: 'Roasted', quantity: '120g', icon: 'nutrition' },
        { id: 'e3', name: 'Quinoa', detail: '', quantity: '1/2 cup', icon: 'grain' },
      ],
      coachNote: 'Omega-3s here support recovery — nice choice for a training night.',
    },
  ],
  snack: [
    {
      name: 'Greek Yogurt & Almonds',
      method: 'Assembled',
      calories: 260,
      calorieRangeLow: 240,
      calorieRangeHigh: 280,
      protein: 20,
      carbs: 16,
      fat: 12,
      fiber: 3,
      confidence: 'high',
      ingredients: [
        { id: 'f1', name: 'Greek yogurt', detail: 'Plain', quantity: '170g', icon: 'icecream' },
        { id: 'f2', name: 'Almonds', detail: 'Raw', quantity: '15g', icon: 'nutrition' },
      ],
      coachNote: 'Solid protein top-up between meals.',
    },
  ],
};

export class MockMealAnalysisService implements MealAnalysisService {
  async analyzeMeal(input: MealAnalysisInput): Promise<MealAnalysisResult> {
    await delay(1400 + Math.random() * 600);
    const options = LIBRARY[input.mealType] ?? LIBRARY.lunch;
    const base = options[Math.floor(Math.random() * options.length)];
    return {
      ...base,
      calories: jitter(base.calories, 0.03),
      protein: jitter(base.protein, 0.05),
      carbs: jitter(base.carbs, 0.05),
      fat: jitter(base.fat, 0.05),
      ingredients: base.ingredients.map((i) => ({ ...i })),
    };
  }
}

export const mealAnalysisService: MealAnalysisService = new MockMealAnalysisService();
