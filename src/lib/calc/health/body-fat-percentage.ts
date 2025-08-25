import { BodyFatInput, BodyFatOutput } from '../schemas';

export function computeBodyFat(input: BodyFatInput): BodyFatOutput {
  const { gender, age, weight, height, waist, hip, neck } = input;

  if (weight <= 0 || height <= 0 || waist <= 0 || neck <= 0) {
    throw new Error('All measurements must be positive');
  }

  let bodyFatPercentage = 0;
  let method = '';

  // Use different methods based on available measurements
  if (gender === 'male') {
    // US Navy method for men
    bodyFatPercentage = 86.010 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76;
    method = 'US Navy Method (Men)';
  } else {
    // US Navy method for women (requires hip measurement)
    if (!hip || hip <= 0) {
      throw new Error('Hip measurement is required for women');
    }
    bodyFatPercentage = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(height) - 78.387;
    method = 'US Navy Method (Women)';
  }

  // Ensure percentage is within reasonable bounds
  bodyFatPercentage = Math.max(2, Math.min(50, bodyFatPercentage));

  const bodyFatMass = (bodyFatPercentage / 100) * weight;
  const leanBodyMass = weight - bodyFatMass;

  // Determine category based on age and gender
  let category = '';
  if (gender === 'male') {
    if (bodyFatPercentage < 6) category = 'Essential Fat';
    else if (bodyFatPercentage < 14) category = 'Athletes';
    else if (bodyFatPercentage < 18) category = 'Fitness';
    else if (bodyFatPercentage < 25) category = 'Average';
    else category = 'Obese';
  } else {
    if (bodyFatPercentage < 14) category = 'Essential Fat';
    else if (bodyFatPercentage < 21) category = 'Athletes';
    else if (bodyFatPercentage < 25) category = 'Fitness';
    else if (bodyFatPercentage < 32) category = 'Average';
    else category = 'Obese';
  }

  return {
    bodyFatPercentage: Math.round(bodyFatPercentage * 10) / 10,
    bodyFatMass: Math.round(bodyFatMass * 10) / 10,
    leanBodyMass: Math.round(leanBodyMass * 10) / 10,
    category,
    method
  };
}
