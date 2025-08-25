import { SimpleInterestInput, SimpleInterestOutput } from '../schemas';

export function computeSimpleInterest(input: SimpleInterestInput): SimpleInterestOutput {
  const { principal, rate, time } = input;

  if (principal <= 0) {
    throw new Error('Principal must be positive');
  }

  if (rate < 0) {
    throw new Error('Rate cannot be negative');
  }

  if (time <= 0) {
    throw new Error('Time must be positive');
  }

  const interest = principal * rate * time;
  const totalAmount = principal + interest;

  return {
    interest,
    totalAmount,
    principal
  };
}
