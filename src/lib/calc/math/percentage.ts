import { PercentageInput, PercentageOutput } from '../schemas';

export function computePercentage(input: PercentageInput): PercentageOutput {
  const { operation, value1, value2 } = input;

  if (value1 <= 0) {
    throw new Error('Value 1 must be positive');
  }

  let result = 0;
  let description = '';

  switch (operation) {
    case 'percentage-of':
      if (value2 <= 0) {
        throw new Error('Value 2 must be positive for percentage of calculation');
      }
      result = (value1 / value2) * 100;
      description = `${value1} is ${result.toFixed(2)}% of ${value2}`;
      break;

    case 'percentage-change':
      if (value2 === 0) {
        throw new Error('Value 2 cannot be zero for percentage change calculation');
      }
      result = ((value1 - value2) / value2) * 100;
      description = `Change from ${value2} to ${value1} is ${result.toFixed(2)}%`;
      break;

    case 'increase-by-percentage':
      result = value1 * (1 + value2 / 100);
      description = `${value1} increased by ${value2}% is ${result.toFixed(2)}`;
      break;

    case 'decrease-by-percentage':
      result = value1 * (1 - value2 / 100);
      description = `${value1} decreased by ${value2}% is ${result.toFixed(2)}`;
      break;

    case 'percentage-difference':
      if (value2 <= 0) {
        throw new Error('Value 2 must be positive for percentage difference calculation');
      }
      result = Math.abs((value1 - value2) / ((value1 + value2) / 2)) * 100;
      description = `Percentage difference between ${value1} and ${value2} is ${result.toFixed(2)}%`;
      break;

    default:
      throw new Error('Invalid operation');
  }

  return {
    result,
    description,
    operation,
    value1,
    value2
  };
}
