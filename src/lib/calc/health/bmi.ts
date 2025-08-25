import { BMIInput, BMIOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Calculate BMI using the formula: BMI = weight_kg / height_m^2
 * Supports both metric and imperial units with automatic conversion
 */
export function computeBMI(input: BMIInput): BMIOutput {
  const { weight, height, unitSystem } = input;
  
  // Validate inputs
  if (weight <= 0) throw new Error('Weight must be positive');
  if (height <= 0) throw new Error('Height must be positive');
  
  // Convert to metric units for calculation
  let weightKg: number;
  let heightM: number;
  
  if (unitSystem === 'imperial') {
    // Convert pounds to kilograms
    weightKg = weight * 0.45359237;
    // Convert inches to meters
    heightM = height * 0.0254;
  } else {
    // Already in metric
    weightKg = weight;
    heightM = height;
  }
  
  // Calculate BMI
  const bmi = weightKg / (heightM * heightM);
  
  // Determine BMI category
  const category = getBMICategory(bmi);
  
  return {
    bmi,
    category: category.name,
    categoryDescription: category.description
  };
}

/**
 * Get BMI category and description based on WHO guidelines
 */
function getBMICategory(bmi: number): { name: string; description: string } {
  if (bmi < 16.0) {
    return {
      name: 'Severely Underweight',
      description: 'BMI below 16.0 indicates severe underweight, which may be associated with health risks.'
    };
  } else if (bmi < 18.5) {
    return {
      name: 'Underweight',
      description: 'BMI between 16.0 and 18.5 indicates underweight, which may be associated with health risks.'
    };
  } else if (bmi < 25.0) {
    return {
      name: 'Normal Weight',
      description: 'BMI between 18.5 and 25.0 is considered normal weight and associated with good health.'
    };
  } else if (bmi < 30.0) {
    return {
      name: 'Overweight',
      description: 'BMI between 25.0 and 30.0 indicates overweight, which may increase health risks.'
    };
  } else if (bmi < 35.0) {
    return {
      name: 'Obese Class I',
      description: 'BMI between 30.0 and 35.0 indicates Class I obesity, associated with increased health risks.'
    };
  } else if (bmi < 40.0) {
    return {
      name: 'Obese Class II',
      description: 'BMI between 35.0 and 40.0 indicates Class II obesity, associated with high health risks.'
    };
  } else {
    return {
      name: 'Obese Class III',
      description: 'BMI of 40.0 or higher indicates Class III obesity, associated with very high health risks.'
    };
  }
}

/**
 * Calculate ideal weight range for a given height
 */
export function calculateIdealWeightRange(height: number, unitSystem: 'metric' | 'imperial'): {
  minWeight: number;
  maxWeight: number;
  minWeightFormatted: string;
  maxWeightFormatted: string;
} {
  let heightM: number;
  
  if (unitSystem === 'imperial') {
    heightM = height * 0.0254;
  } else {
    heightM = height;
  }
  
  // BMI range 18.5 to 24.9
  const minBMI = 18.5;
  const maxBMI = 24.9;
  
  const minWeightKg = minBMI * heightM * heightM;
  const maxWeightKg = maxBMI * heightM * heightM;
  
  let minWeight: number;
  let maxWeight: number;
  
  if (unitSystem === 'imperial') {
    minWeight = minWeightKg / 0.45359237;
    maxWeight = maxWeightKg / 0.45359237;
  } else {
    minWeight = minWeightKg;
    maxWeight = maxWeightKg;
  }
  
  return {
    minWeight,
    maxWeight,
    minWeightFormatted: formatNumber(minWeight, { precision: 1 }),
    maxWeightFormatted: formatNumber(maxWeight, { precision: 1 })
  };
}

/**
 * Calculate weight needed to reach a target BMI
 */
export function calculateWeightForTargetBMI(
  height: number, 
  targetBMI: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  let heightM: number;
  
  if (unitSystem === 'imperial') {
    heightM = height * 0.0254;
  } else {
    heightM = height;
  }
  
  const weightKg = targetBMI * heightM * heightM;
  
  if (unitSystem === 'imperial') {
    return weightKg / 0.45359237;
  } else {
    return weightKg;
  }
}

/**
 * Calculate BMI percentile for children and teens (simplified)
 * Note: This is a simplified version. Real percentile calculations require age and gender-specific charts.
 */
export function calculateBMIPercentile(bmi: number, age: number, gender: 'male' | 'female'): {
  percentile: number;
  category: string;
} {
  // This is a simplified approximation
  // Real percentile calculations require CDC growth charts
  
  let percentile: number;
  let category: string;
  
  if (age < 2) {
    // For very young children, use different criteria
    if (bmi < 14) {
      percentile = 5;
      category = 'Below 5th percentile';
    } else if (bmi < 16) {
      percentile = 25;
      category = '5th to 25th percentile';
    } else if (bmi < 18) {
      percentile = 50;
      category = '25th to 50th percentile';
    } else if (bmi < 20) {
      percentile = 75;
      category = '50th to 75th percentile';
    } else if (bmi < 22) {
      percentile = 95;
      category = '75th to 95th percentile';
    } else {
      percentile = 98;
      category = 'Above 95th percentile';
    }
  } else {
    // For older children and teens, use modified adult criteria
    if (bmi < 18.5) {
      percentile = 10;
      category = 'Below 10th percentile';
    } else if (bmi < 25) {
      percentile = 50;
      category = '10th to 85th percentile';
    } else if (bmi < 30) {
      percentile = 90;
      category = '85th to 95th percentile';
    } else {
      percentile = 98;
      category = 'Above 95th percentile';
    }
  }
  
  return { percentile, category };
}

/**
 * Calculate body surface area using DuBois formula
 */
export function calculateBodySurfaceArea(weight: number, height: number, unitSystem: 'metric' | 'imperial'): number {
  let weightKg: number;
  let heightCm: number;
  
  if (unitSystem === 'imperial') {
    weightKg = weight * 0.45359237;
    heightCm = height * 2.54;
  } else {
    weightKg = weight;
    heightCm = height * 100; // Convert meters to centimeters
  }
  
  // DuBois formula: BSA = 0.007184 × weight^0.425 × height^0.725
  return 0.007184 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725);
}

/**
 * Calculate BMI for different age groups with adjusted ranges
 */
export function calculateAgeAdjustedBMI(
  bmi: number, 
  age: number
): { adjustedCategory: string; healthRisk: string } {
  let adjustedCategory: string;
  let healthRisk: string;
  
  if (age < 18) {
    // Children and teens have different BMI interpretations
    if (bmi < 18.5) {
      adjustedCategory = 'Underweight for age';
      healthRisk = 'May indicate nutritional deficiencies or growth issues';
    } else if (bmi < 25) {
      adjustedCategory = 'Normal weight for age';
      healthRisk = 'Generally healthy weight range for age';
    } else if (bmi < 30) {
      adjustedCategory = 'Overweight for age';
      healthRisk = 'May increase risk of health problems';
    } else {
      adjustedCategory = 'Obese for age';
      healthRisk = 'Significantly increased health risks';
    }
  } else if (age >= 65) {
    // Elderly may have different BMI ranges
    if (bmi < 23) {
      adjustedCategory = 'Underweight for age';
      healthRisk = 'May indicate malnutrition or health issues';
    } else if (bmi < 30) {
      adjustedCategory = 'Normal weight for age';
      healthRisk = 'Generally healthy weight range for age';
    } else {
      adjustedCategory = 'Overweight for age';
      healthRisk = 'May increase health risks';
    }
  } else {
    // Standard adult ranges
    if (bmi < 18.5) {
      adjustedCategory = 'Underweight';
      healthRisk = 'May be associated with health risks';
    } else if (bmi < 25) {
      adjustedCategory = 'Normal weight';
      healthRisk = 'Associated with good health';
    } else if (bmi < 30) {
      adjustedCategory = 'Overweight';
      healthRisk = 'May increase health risks';
    } else {
      adjustedCategory = 'Obese';
      healthRisk = 'Significantly increased health risks';
    }
  }
  
  return { adjustedCategory, healthRisk };
}

/**
 * Format BMI results for display
 */
export function formatBMIResults(output: BMIOutput): {
  bmiFormatted: string;
  categoryFormatted: string;
} {
  return {
    bmiFormatted: formatNumber(output.bmi, { precision: 1 }),
    categoryFormatted: output.category
  };
}
