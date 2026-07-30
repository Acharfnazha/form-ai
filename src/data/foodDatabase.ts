export interface FoodItem {
  id: string;
  name: string;
  servingLabel: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const foodDatabase: FoodItem[] = [
  { id: 'f1', name: 'Chicken breast (grilled)', servingLabel: '100g', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { id: 'f2', name: 'White rice (cooked)', servingLabel: '1 cup', calories: 205, protein: 4.3, carbs: 45, fat: 0.4 },
  { id: 'f3', name: 'Greek yogurt (plain, 2%)', servingLabel: '170g', calories: 146, protein: 20, carbs: 8, fat: 4 },
  { id: 'f4', name: 'Banana', servingLabel: '1 medium', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { id: 'f5', name: 'Almonds', servingLabel: '28g', calories: 164, protein: 6, carbs: 6, fat: 14 },
  { id: 'f6', name: 'Salmon fillet (baked)', servingLabel: '150g', calories: 280, protein: 39, carbs: 0, fat: 13 },
  { id: 'f7', name: 'Whole eggs', servingLabel: '2 large', calories: 156, protein: 12, carbs: 1, fat: 11 },
  { id: 'f8', name: 'Oats (dry)', servingLabel: '60g', calories: 228, protein: 8, carbs: 40, fat: 4 },
  { id: 'f9', name: 'Avocado', servingLabel: '1/2 medium', calories: 120, protein: 1.5, carbs: 6, fat: 11 },
  { id: 'f10', name: 'Broccoli (steamed)', servingLabel: '1 cup', calories: 55, protein: 4, carbs: 11, fat: 0.6 },
  { id: 'f11', name: 'Whey protein powder', servingLabel: '1 scoop', calories: 120, protein: 24, carbs: 3, fat: 1 },
  { id: 'f12', name: 'Sweet potato (baked)', servingLabel: '150g', calories: 129, protein: 2.3, carbs: 30, fat: 0.2 },
];
