import { WeightInput, WeightOutput } from '../schemas';

export function computeWeight(input: WeightInput): WeightOutput {
  const { value, fromUnit, toUnit } = input;

  if (value <= 0) {
    throw new Error('Value must be positive');
  }

  // Convert to grams first (base unit)
  let grams = 0;
  switch (fromUnit) {
    case 'mg':
      grams = value / 1000;
      break;
    case 'g':
      grams = value;
      break;
    case 'kg':
      grams = value * 1000;
      break;
    case 'lb':
      grams = value * 453.59237;
      break;
    case 'oz':
      grams = value * 28.349523125;
      break;
    case 'ton':
      grams = value * 1000000;
      break;
    default:
      throw new Error('Invalid from unit');
  }

  // Convert from grams to target unit
  let result = 0;
  switch (toUnit) {
    case 'mg':
      result = grams * 1000;
      break;
    case 'g':
      result = grams;
      break;
    case 'kg':
      result = grams / 1000;
      break;
    case 'lb':
      result = grams / 453.59237;
      break;
    case 'oz':
      result = grams / 28.349523125;
      break;
    case 'ton':
      result = grams / 1000000;
      break;
    default:
      throw new Error('Invalid to unit');
  }

  return {
    originalValue: value,
    originalUnit: fromUnit,
    convertedValue: result,
    convertedUnit: toUnit
  };
}
