import { BMRInput, BMROutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Calculate BMR using Mifflin-St Jeor formula:
 * Male: 10W + 6.25H - 5A + 5
 * Female: 10W + 6.25H - 5A - 161
 * where W = weight in kg, H = height in cm, A = age in years
 */
export function computeBMR(input: BMRInput): BMROutput {
  const { weight, height, age, gender, activityLevel, unitSystem } = input;
  
  // Validate inputs
  if (weight <= 0) throw new Error('Weight must be positive');
  if (height <= 0) throw new Error('Height must be positive');
  if (age <= 0) throw new Error('Age must be positive');
  if (age > 120) throw new Error('Age must be reasonable');
  
  // Convert to metric units for calculation
  let weightKg: number;
  let heightCm: number;
  
  if (unitSystem === 'imperial') {
    // Convert pounds to kilograms
    weightKg = weight * 0.45359237;
    // Convert inches to centimeters
    heightCm = height * 2.54;
  } else {
    // Already in metric
    weightKg = weight;
    heightCm = height * 100; // Convert meters to centimeters
  }
  
  // Calculate BMR using Mifflin-St Jeor formula
  let bmr: number;
  
  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
  
  // Calculate TDEE based on activity level
  const activityMultiplier = getActivityMultiplier(activityLevel);
  const tdee = bmr * activityMultiplier;
  
  return {
    bmr,
    tdee,
    activityMultiplier
  };
}

/**
 * Get activity level multiplier
 */
function getActivityMultiplier(activityLevel: number): number {
  const multipliers = {
    1.2: 'Sedentary (little or no exercise)',
    1.375: 'Lightly active (light exercise 1-3 days/week)',
    1.55: 'Moderately active (moderate exercise 3-5 days/week)',
    1.725: 'Very active (hard exercise 6-7 days/week)',
    1.9: 'Extremely active (very hard exercise, physical job)'
  };
  
  return activityLevel;
}

/**
 * Calculate BMR using Harris-Benedict formula (alternative)
 */
export function calculateBMRHarrisBenedict(
  weight: number, 
  height: number, 
  age: number, 
  gender: 'male' | 'female', 
  unitSystem: 'metric' | 'imperial'
): number {
  let weightKg: number;
  let heightCm: number;
  
  if (unitSystem === 'imperial') {
    weightKg = weight * 0.45359237;
    heightCm = height * 2.54;
  } else {
    weightKg = weight;
    heightCm = height * 100;
  }
  
  if (gender === 'male') {
    return 88.362 + (13.397 * weightKg) + (4.799 * heightCm) - (5.677 * age);
  } else {
    return 447.593 + (9.247 * weightKg) + (3.098 * heightCm) - (4.330 * age);
  }
}

/**
 * Calculate BMR using Katch-McArdle formula (requires body fat percentage)
 */
export function calculateBMRKatchMcArdle(
  weight: number, 
  bodyFatPercentage: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  let weightKg: number;
  
  if (unitSystem === 'imperial') {
    weightKg = weight * 0.45359237;
  } else {
    weightKg = weight;
  }
  
  // Calculate lean body mass
  const leanBodyMass = weightKg * (1 - bodyFatPercentage / 100);
  
  // Katch-McArdle formula: BMR = 370 + (21.6 × lean body mass)
  return 370 + (21.6 * leanBodyMass);
}

/**
 * Calculate calories needed for weight loss
 */
export function calculateWeightLossCalories(tdee: number, weeklyLossGoal: number): {
  dailyCalories: number;
  weeklyDeficit: number;
  dailyDeficit: number;
} {
  // 1 pound of fat = 3500 calories
  const weeklyDeficit = weeklyLossGoal * 3500;
  const dailyDeficit = weeklyDeficit / 7;
  const dailyCalories = tdee - dailyDeficit;
  
  return {
    dailyCalories: Math.max(dailyCalories, 1200), // Minimum safe calories
    weeklyDeficit,
    dailyDeficit
  };
}

/**
 * Calculate calories needed for weight gain
 */
export function calculateWeightGainCalories(tdee: number, weeklyGainGoal: number): {
  dailyCalories: number;
  weeklySurplus: number;
  dailySurplus: number;
} {
  // 1 pound of fat = 3500 calories
  const weeklySurplus = weeklyGainGoal * 3500;
  const dailySurplus = weeklySurplus / 7;
  const dailyCalories = tdee + dailySurplus;
  
  return {
    dailyCalories,
    weeklySurplus,
    dailySurplus
  };
}

/**
 * Calculate macronutrient breakdown
 */
export function calculateMacros(
  calories: number, 
  proteinPercentage: number = 25, 
  fatPercentage: number = 30, 
  carbPercentage: number = 45
): {
  protein: { grams: number; calories: number };
  fat: { grams: number; calories: number };
  carbs: { grams: number; calories: number };
} {
  // Normalize percentages to ensure they sum to 100
  const total = proteinPercentage + fatPercentage + carbPercentage;
  const normalizedProtein = proteinPercentage / total;
  const normalizedFat = fatPercentage / total;
  const normalizedCarbs = carbPercentage / total;
  
  const proteinCalories = calories * normalizedProtein;
  const fatCalories = calories * normalizedFat;
  const carbCalories = calories * normalizedCarbs;
  
  return {
    protein: {
      grams: proteinCalories / 4, // 4 calories per gram of protein
      calories: proteinCalories
    },
    fat: {
      grams: fatCalories / 9, // 9 calories per gram of fat
      calories: fatCalories
    },
    carbs: {
      grams: carbCalories / 4, // 4 calories per gram of carbs
      calories: carbCalories
    }
  };
}

/**
 * Calculate activity level description
 */
export function getActivityLevelDescription(activityLevel: number): string {
  const descriptions = {
    1.2: 'Sedentary - Little or no exercise, desk job',
    1.375: 'Lightly Active - Light exercise 1-3 days/week',
    1.55: 'Moderately Active - Moderate exercise 3-5 days/week',
    1.725: 'Very Active - Hard exercise 6-7 days/week',
    1.9: 'Extremely Active - Very hard exercise, physical job'
  };
  
  return descriptions[activityLevel as keyof typeof descriptions] || 'Unknown activity level';
}

/**
 * Calculate adjusted BMR for different age groups
 */
export function calculateAgeAdjustedBMR(
  bmr: number, 
  age: number
): { adjustedBMR: number; adjustmentFactor: number } {
  let adjustmentFactor = 1;
  
  if (age < 18) {
    // Adolescents may have higher BMR
    adjustmentFactor = 1.1;
  } else if (age >= 65) {
    // Elderly may have lower BMR
    adjustmentFactor = 0.9;
  }
  
  return {
    adjustedBMR: bmr * adjustmentFactor,
    adjustmentFactor
  };
}

/**
 * Calculate BMR for different body compositions
 */
export function calculateBodyCompositionBMR(
  weight: number, 
  height: number, 
  age: number, 
  gender: 'male' | 'female', 
  bodyFatPercentage: number, 
  unitSystem: 'metric' | 'imperial'
): {
  mifflinStJeor: number;
  harrisBenedict: number;
  katchMcArdle: number;
} {
  return {
    mifflinStJeor: computeBMR({ weight, height, age, gender, activityLevel: 1.2, unitSystem }).bmr,
    harrisBenedict: calculateBMRHarrisBenedict(weight, height, age, gender, unitSystem),
    katchMcArdle: calculateBMRKatchMcArdle(weight, bodyFatPercentage, unitSystem)
  };
}

/**
 * Format BMR results for display
 */
export function formatBMRResults(output: BMROutput): {
  bmrFormatted: string;
  tdeeFormatted: string;
  activityLevelDescription: string;
} {
  return {
    bmrFormatted: formatNumber(output.bmr, { precision: 0 }),
    tdeeFormatted: formatNumber(output.tdee, { precision: 0 }),
    activityLevelDescription: getActivityLevelDescription(output.activityMultiplier)
  };
}
