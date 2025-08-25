import { SpeedInput, SpeedOutput } from '../schemas';

export function computeSpeed(input: SpeedInput): SpeedOutput {
  const { value, fromUnit, toUnit } = input;

  if (value <= 0) {
    throw new Error('Value must be positive');
  }

  // Convert to meters per second first (base unit)
  let mps = 0;
  switch (fromUnit) {
    case 'mps':
      mps = value;
      break;
    case 'kph':
      mps = value / 3.6;
      break;
    case 'mph':
      mps = value * 0.44704;
      break;
    case 'knots':
      mps = value * 0.514444;
      break;
    case 'fps':
      mps = value * 0.3048;
      break;
    default:
      throw new Error('Invalid from unit');
  }

  // Convert from mps to target unit
  let result = 0;
  switch (toUnit) {
    case 'mps':
      result = mps;
      break;
    case 'kph':
      result = mps * 3.6;
      break;
    case 'mph':
      result = mps / 0.44704;
      break;
    case 'knots':
      result = mps / 0.514444;
      break;
    case 'fps':
      result = mps / 0.3048;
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
