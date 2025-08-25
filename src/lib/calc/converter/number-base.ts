import { NumberBaseInput, NumberBaseOutput } from '../schemas';

export function computeNumberBase(input: NumberBaseInput): NumberBaseOutput {
  const { value, fromBase, toBase } = input;

  if (fromBase < 2 || fromBase > 36 || toBase < 2 || toBase > 36) {
    throw new Error('Base must be between 2 and 36');
  }

  // Convert to decimal first
  const decimalValue = parseInt(value, fromBase);

  if (isNaN(decimalValue)) {
    throw new Error(`Invalid number for base ${fromBase}`);
  }

  // Convert from decimal to target base
  const convertedValue = decimalValue.toString(toBase).toUpperCase();

  return {
    originalValue: value,
    convertedValue,
    fromBase,
    toBase,
    decimalValue
  };
}
