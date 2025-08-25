import { PressureInput, PressureOutput } from '../schemas';

export function computePressure(input: PressureInput): PressureOutput {
  const { value, fromUnit, toUnit } = input;

  if (value <= 0) {
    throw new Error('Value must be positive');
  }

  // Convert to Pascals first (base unit)
  let pa = 0;
  switch (fromUnit) {
    case 'pa':
      pa = value;
      break;
    case 'kpa':
      pa = value * 1000;
      break;
    case 'mpa':
      pa = value * 1000000;
      break;
    case 'bar':
      pa = value * 100000;
      break;
    case 'atm':
      pa = value * 101325;
      break;
    case 'psi':
      pa = value * 6894.76;
      break;
    default:
      throw new Error('Invalid from unit');
  }

  // Convert from Pa to target unit
  let result = 0;
  switch (toUnit) {
    case 'pa':
      result = pa;
      break;
    case 'kpa':
      result = pa / 1000;
      break;
    case 'mpa':
      result = pa / 1000000;
      break;
    case 'bar':
      result = pa / 100000;
      break;
    case 'atm':
      result = pa / 101325;
      break;
    case 'psi':
      result = pa / 6894.76;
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
