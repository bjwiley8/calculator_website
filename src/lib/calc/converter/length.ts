import { LengthInput, LengthOutput } from '../schemas';

export function computeLength(input: LengthInput): LengthOutput {
  const { value, fromUnit, toUnit } = input;

  if (value <= 0) {
    throw new Error('Value must be positive');
  }

  // Convert to meters first (base unit)
  let meters = 0;
  switch (fromUnit) {
    case 'mm':
      meters = value / 1000;
      break;
    case 'cm':
      meters = value / 100;
      break;
    case 'm':
      meters = value;
      break;
    case 'km':
      meters = value * 1000;
      break;
    case 'in':
      meters = value * 0.0254;
      break;
    case 'ft':
      meters = value * 0.3048;
      break;
    case 'yd':
      meters = value * 0.9144;
      break;
    case 'mi':
      meters = value * 1609.344;
      break;
    default:
      throw new Error('Invalid from unit');
  }

  // Convert from meters to target unit
  let result = 0;
  switch (toUnit) {
    case 'mm':
      result = meters * 1000;
      break;
    case 'cm':
      result = meters * 100;
      break;
    case 'm':
      result = meters;
      break;
    case 'km':
      result = meters / 1000;
      break;
    case 'in':
      result = meters / 0.0254;
      break;
    case 'ft':
      result = meters / 0.3048;
      break;
    case 'yd':
      result = meters / 0.9144;
      break;
    case 'mi':
      result = meters / 1609.344;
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
