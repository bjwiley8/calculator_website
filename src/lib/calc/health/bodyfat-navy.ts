import { BodyFatInput, BodyFatOutput } from '../schemas';
import { formatNumber, formatPercentage } from '../format';

/**
 * Calculate body fat percentage using US Navy method
 * Male: % = 86.010*log10(waist-neck) - 70.041*log10(height) + 36.76
 * Female: % = 163.205*log10(waist+hip-neck) - 97.684*log10(height) - 78.387
 * All measurements in inches
 */
export function computeBodyFat(input: BodyFatInput): BodyFatOutput {
  const { height, neck, waist, gender, unitSystem } = input;
  
  // Validate inputs
  if (height <= 0) throw new Error('Height must be positive');
  if (neck <= 0) throw new Error('Neck circumference must be positive');
  if (waist <= 0) throw new Error('Waist circumference must be positive');
  if (waist <= neck) throw new Error('Waist must be larger than neck');
  
  // Convert to inches for calculation
  let heightInches: number;
  let neckInches: number;
  let waistInches: number;
  
  if (unitSystem === 'metric') {
    // Convert cm to inches
    heightInches = height * 0.393701;
    neckInches = neck * 0.393701;
    waistInches = waist * 0.393701;
  } else {
    // Already in inches
    heightInches = height;
    neckInches = neck;
    waistInches = waist;
  }
  
  // Calculate body fat percentage using US Navy formula
  let bodyFatPercentage: number;
  
  if (gender === 'male') {
    bodyFatPercentage = 86.010 * Math.log10(waistInches - neckInches) - 
                        70.041 * Math.log10(heightInches) + 36.76;
  } else {
    // For females, we need hip measurement which is not in the input
    // This is a limitation of the current input schema
    throw new Error('Female body fat calculation requires hip measurement');
  }
  
  // Ensure result is within reasonable bounds
  bodyFatPercentage = Math.max(2, Math.min(50, bodyFatPercentage));
  
  // Determine body fat category
  const category = getBodyFatCategory(bodyFatPercentage, gender);
  
  return {
    bodyFatPercentage,
    category: category.name
  };
}

/**
 * Calculate body fat percentage for females (requires hip measurement)
 */
export function computeBodyFatFemale(
  height: number, 
  neck: number, 
  waist: number, 
  hip: number, 
  unitSystem: 'metric' | 'imperial'
): BodyFatOutput {
  // Validate inputs
  if (height <= 0) throw new Error('Height must be positive');
  if (neck <= 0) throw new Error('Neck circumference must be positive');
  if (waist <= 0) throw new Error('Waist circumference must be positive');
  if (hip <= 0) throw new Error('Hip circumference must be positive');
  
  // Convert to inches for calculation
  let heightInches: number;
  let neckInches: number;
  let waistInches: number;
  let hipInches: number;
  
  if (unitSystem === 'metric') {
    // Convert cm to inches
    heightInches = height * 0.393701;
    neckInches = neck * 0.393701;
    waistInches = waist * 0.393701;
    hipInches = hip * 0.393701;
  } else {
    // Already in inches
    heightInches = height;
    neckInches = neck;
    waistInches = waist;
    hipInches = hip;
  }
  
  // Calculate body fat percentage using US Navy formula for females
  const bodyFatPercentage = 163.205 * Math.log10(waistInches + hipInches - neckInches) - 
                           97.684 * Math.log10(heightInches) - 78.387;
  
  // Ensure result is within reasonable bounds
  const clampedPercentage = Math.max(10, Math.min(50, bodyFatPercentage));
  
  // Determine body fat category
  const category = getBodyFatCategory(clampedPercentage, 'female');
  
  return {
    bodyFatPercentage: clampedPercentage,
    category: category.name
  };
}

/**
 * Get body fat category based on percentage and gender
 */
function getBodyFatCategory(bodyFatPercentage: number, gender: 'male' | 'female'): { name: string; description: string } {
  if (gender === 'male') {
    if (bodyFatPercentage < 6) {
      return {
        name: 'Essential Fat',
        description: 'Essential fat levels. This is the minimum amount of body fat needed for basic physical and physiological health.'
      };
    } else if (bodyFatPercentage < 14) {
      return {
        name: 'Athletes',
        description: 'Typical body fat levels for athletes. Associated with excellent fitness and performance.'
      };
    } else if (bodyFatPercentage < 18) {
      return {
        name: 'Fitness',
        description: 'Fitness level body fat. Associated with good health and fitness.'
      };
    } else if (bodyFatPercentage < 25) {
      return {
        name: 'Average',
        description: 'Average body fat levels. Generally healthy but room for improvement.'
      };
    } else if (bodyFatPercentage < 32) {
      return {
        name: 'Above Average',
        description: 'Above average body fat levels. May indicate need for lifestyle changes.'
      };
    } else {
      return {
        name: 'Obese',
        description: 'High body fat levels. Associated with increased health risks.'
      };
    }
  } else {
    // Female categories
    if (bodyFatPercentage < 14) {
      return {
        name: 'Essential Fat',
        description: 'Essential fat levels. This is the minimum amount of body fat needed for basic physical and physiological health.'
      };
    } else if (bodyFatPercentage < 21) {
      return {
        name: 'Athletes',
        description: 'Typical body fat levels for athletes. Associated with excellent fitness and performance.'
      };
    } else if (bodyFatPercentage < 25) {
      return {
        name: 'Fitness',
        description: 'Fitness level body fat. Associated with good health and fitness.'
      };
    } else if (bodyFatPercentage < 32) {
      return {
        name: 'Average',
        description: 'Average body fat levels. Generally healthy but room for improvement.'
      };
    } else if (bodyFatPercentage < 38) {
      return {
        name: 'Above Average',
        description: 'Above average body fat levels. May indicate need for lifestyle changes.'
      };
    } else {
      return {
        name: 'Obese',
        description: 'High body fat levels. Associated with increased health risks.'
      };
    }
  }
}

/**
 * Calculate lean body mass
 */
export function calculateLeanBodyMass(
  weight: number, 
  bodyFatPercentage: number, 
  unitSystem: 'metric' | 'imperial'
): { leanBodyMass: number; fatMass: number; unit: string } {
  let weightKg: number;
  
  if (unitSystem === 'imperial') {
    weightKg = weight * 0.45359237;
  } else {
    weightKg = weight;
  }
  
  const fatMass = weightKg * (bodyFatPercentage / 100);
  const leanBodyMass = weightKg - fatMass;
  
  return {
    leanBodyMass,
    fatMass,
    unit: 'kg'
  };
}

/**
 * Calculate ideal body fat percentage range
 */
export function calculateIdealBodyFatRange(gender: 'male' | 'female'): {
  minPercentage: number;
  maxPercentage: number;
  description: string;
} {
  if (gender === 'male') {
    return {
      minPercentage: 8,
      maxPercentage: 19,
      description: 'Ideal body fat range for men: 8-19%'
    };
  } else {
    return {
      minPercentage: 21,
      maxPercentage: 33,
      description: 'Ideal body fat range for women: 21-33%'
    };
  }
}

/**
 * Calculate body fat percentage using skinfold method (simplified)
 */
export function calculateBodyFatSkinfold(
  skinfoldSum: number, 
  age: number, 
  gender: 'male' | 'female'
): number {
  // Simplified skinfold calculation
  // This is a basic approximation - real skinfold calculations use specific formulas
  
  let bodyFatPercentage: number;
  
  if (gender === 'male') {
    bodyFatPercentage = (skinfoldSum * 0.1051) + 2.585;
  } else {
    bodyFatPercentage = (skinfoldSum * 0.1548) + 3.580;
  }
  
  // Age adjustment
  if (age > 30) {
    bodyFatPercentage += (age - 30) * 0.1;
  }
  
  return Math.max(2, Math.min(50, bodyFatPercentage));
}

/**
 * Calculate body fat percentage using BMI method (less accurate)
 */
export function calculateBodyFatFromBMI(
  bmi: number, 
  age: number, 
  gender: 'male' | 'female'
): number {
  // This is a rough estimation and less accurate than other methods
  
  let bodyFatPercentage: number;
  
  if (gender === 'male') {
    bodyFatPercentage = (1.20 * bmi) + (0.23 * age) - 16.2;
  } else {
    bodyFatPercentage = (1.20 * bmi) + (0.23 * age) - 5.4;
  }
  
  return Math.max(2, Math.min(50, bodyFatPercentage));
}

/**
 * Calculate body composition metrics
 */
export function calculateBodyComposition(
  weight: number, 
  bodyFatPercentage: number, 
  unitSystem: 'metric' | 'imperial'
): {
  leanBodyMass: number;
  fatMass: number;
  leanBodyMassFormatted: string;
  fatMassFormatted: string;
  bodyFatFormatted: string;
} {
  const composition = calculateLeanBodyMass(weight, bodyFatPercentage, unitSystem);
  
  return {
    leanBodyMass: composition.leanBodyMass,
    fatMass: composition.fatMass,
    leanBodyMassFormatted: formatNumber(composition.leanBodyMass, { precision: 1 }) + ' kg',
    fatMassFormatted: formatNumber(composition.fatMass, { precision: 1 }) + ' kg',
    bodyFatFormatted: formatPercentage(bodyFatPercentage / 100, { precision: 1 })
  };
}

/**
 * Format body fat results for display
 */
export function formatBodyFatResults(output: BodyFatOutput): {
  bodyFatFormatted: string;
  categoryFormatted: string;
} {
  return {
    bodyFatFormatted: formatPercentage(output.bodyFatPercentage / 100, { precision: 1 }),
    categoryFormatted: output.category
  };
}
