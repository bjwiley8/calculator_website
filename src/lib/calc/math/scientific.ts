import { ScientificInput, ScientificOutput } from '../schemas';

export function computeScientific(input: ScientificInput): ScientificOutput {
  const { operation, value, base, exponent } = input;

  let result = 0;

  switch (operation) {
    case 'sin':
      result = Math.sin(value * Math.PI / 180); // Convert to radians
      break;

    case 'cos':
      result = Math.cos(value * Math.PI / 180); // Convert to radians
      break;

    case 'tan':
      result = Math.tan(value * Math.PI / 180); // Convert to radians
      break;

    case 'log':
      if (value <= 0) {
        throw new Error('Value must be positive for logarithm');
      }
      if (base && base <= 0) {
        throw new Error('Base must be positive for logarithm');
      }
      result = base ? Math.log(value) / Math.log(base) : Math.log10(value);
      break;

    case 'ln':
      if (value <= 0) {
        throw new Error('Value must be positive for natural logarithm');
      }
      result = Math.log(value);
      break;

    case 'sqrt':
      if (value < 0) {
        throw new Error('Value must be non-negative for square root');
      }
      result = Math.sqrt(value);
      break;

    case 'power':
      if (!exponent) {
        throw new Error('Exponent is required for power operation');
      }
      result = Math.pow(value, exponent);
      break;

    default:
      throw new Error('Invalid operation');
  }

  return {
    result,
    operation,
    input: value
  };
}
