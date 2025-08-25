import { EnergyInput, EnergyOutput } from '../schemas';

export function computeEnergy(input: EnergyInput): EnergyOutput {
  const { value, fromUnit, toUnit } = input;

  if (value <= 0) {
    throw new Error('Value must be positive');
  }

  // Convert to Joules first (base unit)
  let joules = 0;
  switch (fromUnit) {
    case 'j':
      joules = value;
      break;
    case 'kj':
      joules = value * 1000;
      break;
    case 'cal':
      joules = value * 4.184;
      break;
    case 'kcal':
      joules = value * 4184;
      break;
    case 'wh':
      joules = value * 3600;
      break;
    case 'kwh':
      joules = value * 3600000;
      break;
    default:
      throw new Error('Invalid from unit');
  }

  // Convert from Joules to target unit
  let result = 0;
  switch (toUnit) {
    case 'j':
      result = joules;
      break;
    case 'kj':
      result = joules / 1000;
      break;
    case 'cal':
      result = joules / 4.184;
      break;
    case 'kcal':
      result = joules / 4184;
      break;
    case 'wh':
      result = joules / 3600;
      break;
    case 'kwh':
      result = joules / 3600000;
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
