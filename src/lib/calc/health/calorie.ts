import { CalorieInput, CalorieOutput } from '../schemas';

export function computeCalorie(input: CalorieInput): CalorieOutput {
  const { age, gender, weight, height, activityLevel, goal } = input;

  if (age <= 0 || weight <= 0 || height <= 0) {
    throw new Error('Age, weight, and height must be positive');
  }

  // Calculate BMR using Mifflin-St Jeor Equation
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Activity multipliers
  const activityMultipliers = {
    sedentary: 1.2,      // Little or no exercise
    lightly: 1.375,      // Light exercise 1-3 days/week
    moderately: 1.55,    // Moderate exercise 3-5 days/week
    very: 1.725,         // Hard exercise 6-7 days/week
    extremely: 1.9       // Very hard exercise, physical job
  };

  const tdee = bmr * activityMultipliers[activityLevel];

  // Goal adjustments
  let dailyCalories = tdee;
  switch (goal) {
    case 'lose':
      dailyCalories = tdee - 500; // 500 calorie deficit for ~1 lb/week loss
      break;
    case 'gain':
      dailyCalories = tdee + 500; // 500 calorie surplus for ~1 lb/week gain
      break;
    case 'maintain':
    default:
      dailyCalories = tdee;
      break;
  }

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    dailyCalories: Math.round(dailyCalories),
    goal,
    activityLevel
  };
}
