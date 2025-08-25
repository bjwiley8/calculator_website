import { MacroInput, MacroOutput } from '../schemas';

export function computeMacro(input: MacroInput): MacroOutput {
  const { calories, goal, weight } = input;

  if (calories <= 0 || weight <= 0) {
    throw new Error('Calories and weight must be positive');
  }

  // Protein: 1.6-2.2g per kg for most people, higher for weight loss
  let proteinRatio = 0.2; // 20% of calories
  if (goal === 'lose') {
    proteinRatio = 0.3; // 30% for weight loss
  } else if (goal === 'gain') {
    proteinRatio = 0.25; // 25% for muscle gain
  }

  // Fat: 20-35% of calories
  const fatRatio = 0.25; // 25% of calories

  // Carbs: remainder
  const carbRatio = 1 - proteinRatio - fatRatio;

  const proteinCalories = calories * proteinRatio;
  const fatCalories = calories * fatRatio;
  const carbCalories = calories * carbRatio;

  // Convert to grams (4 cal/g for protein and carbs, 9 cal/g for fat)
  const protein = proteinCalories / 4;
  const carbs = carbCalories / 4;
  const fat = fatCalories / 9;

  return {
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fat: Math.round(fat),
    proteinCalories: Math.round(proteinCalories),
    carbCalories: Math.round(carbCalories),
    fatCalories: Math.round(fatCalories)
  };
}
