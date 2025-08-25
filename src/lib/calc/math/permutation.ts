import { PermutationInput, PermutationOutput } from '../schemas';

function factorial(n: number): number {
  if (n < 0) return 0;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

export function computePermutation(input: PermutationInput): PermutationOutput {
  const { n, r, operation } = input;

  if (n < 0 || r < 0) {
    throw new Error('Values must be non-negative');
  }

  if (r > n) {
    throw new Error('r cannot be greater than n');
  }

  let result = 0;
  let formula = '';

  switch (operation) {
    case 'permutation':
      result = factorial(n) / factorial(n - r);
      formula = `P(${n}, ${r}) = ${n}! / (${n} - ${r})! = ${n}! / ${n - r}!`;
      break;

    case 'combination':
      result = factorial(n) / (factorial(r) * factorial(n - r));
      formula = `C(${n}, ${r}) = ${n}! / (${r}! * (${n} - ${r})!)`;
      break;

    case 'factorial':
      result = factorial(n);
      formula = `${n}! = ${result}`;
      break;

    default:
      throw new Error('Invalid operation');
  }

  return {
    result: Math.round(result),
    formula,
    operation,
    n,
    r
  };
}
