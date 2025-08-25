import { FractionInput, FractionOutput } from '../schemas';

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function simplifyFraction(numerator: number, denominator: number): { numerator: number; denominator: number } {
  const divisor = gcd(Math.abs(numerator), Math.abs(denominator));
  return {
    numerator: numerator / divisor,
    denominator: denominator / divisor
  };
}

export function computeFraction(input: FractionInput): FractionOutput {
  const { operation, numerator1, denominator1, numerator2, denominator2 } = input;

  if (denominator1 === 0) {
    throw new Error('Denominator 1 cannot be zero');
  }

  let resultNumerator = 0;
  let resultDenominator = 1;

  switch (operation) {
    case 'simplify':
      const simplified = simplifyFraction(numerator1, denominator1);
      resultNumerator = simplified.numerator;
      resultDenominator = simplified.denominator;
      break;

    case 'add':
    case 'subtract':
      if (!numerator2 || !denominator2) {
        throw new Error('Second fraction is required for addition/subtraction');
      }
      if (denominator2 === 0) {
        throw new Error('Denominator 2 cannot be zero');
      }
      const lcm = (denominator1 * denominator2) / gcd(denominator1, denominator2);
      const newNum1 = numerator1 * (lcm / denominator1);
      const newNum2 = numerator2 * (lcm / denominator2);
      resultNumerator = operation === 'add' ? newNum1 + newNum2 : newNum1 - newNum2;
      resultDenominator = lcm;
      break;

    case 'multiply':
      if (!numerator2 || !denominator2) {
        throw new Error('Second fraction is required for multiplication');
      }
      if (denominator2 === 0) {
        throw new Error('Denominator 2 cannot be zero');
      }
      resultNumerator = numerator1 * numerator2;
      resultDenominator = denominator1 * denominator2;
      break;

    case 'divide':
      if (!numerator2 || !denominator2) {
        throw new Error('Second fraction is required for division');
      }
      if (numerator2 === 0) {
        throw new Error('Cannot divide by zero');
      }
      resultNumerator = numerator1 * denominator2;
      resultDenominator = denominator1 * numerator2;
      break;

    default:
      throw new Error('Invalid operation');
  }

  // Simplify the result
  const simplified = simplifyFraction(resultNumerator, resultDenominator);
  const decimal = simplified.numerator / simplified.denominator;
  const percentage = decimal * 100;

  let resultString = '';
  if (simplified.denominator === 1) {
    resultString = simplified.numerator.toString();
  } else {
    resultString = `${simplified.numerator}/${simplified.denominator}`;
  }

  return {
    result: resultString,
    decimal,
    percentage,
    operation
  };
}
