import { IdealWeightInput, IdealWeightOutput } from '../schemas';

export function computeIdealWeight(input: IdealWeightInput): IdealWeightOutput {
  const { height, gender, frame } = input;

  if (height <= 0) {
    throw new Error('Height must be positive');
  }

  // Convert height to inches if in cm
  const heightInches = height > 100 ? height / 2.54 : height;

  let baseWeight = 0;

  // Calculate base weight using different formulas
  if (gender === 'male') {
    // Hamwi formula for men
    baseWeight = 106 + (6 * (heightInches - 60));
  } else {
    // Hamwi formula for women
    baseWeight = 100 + (5 * (heightInches - 60));
  }

  // Adjust for frame size
  let frameAdjustment = 0;
  switch (frame) {
    case 'small':
      frameAdjustment = -0.1;
      break;
    case 'medium':
      frameAdjustment = 0;
      break;
    case 'large':
      frameAdjustment = 0.1;
      break;
  }

  const idealWeight = baseWeight * (1 + frameAdjustment);
  const rangeMin = idealWeight * 0.9;
  const rangeMax = idealWeight * 1.1;

  // Convert to kg if needed
  const weightInKg = idealWeight * 0.453592;
  const rangeMinKg = rangeMin * 0.453592;
  const rangeMaxKg = rangeMax * 0.453592;

  return {
    idealWeight: Math.round(idealWeight),
    idealWeightKg: Math.round(weightInKg),
    rangeMin: Math.round(rangeMin),
    rangeMax: Math.round(rangeMax),
    rangeMinKg: Math.round(rangeMinKg),
    rangeMaxKg: Math.round(rangeMaxKg),
    height: heightInches,
    gender,
    frame
  };
}
