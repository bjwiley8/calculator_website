import { PresentValueInput, PresentValueOutput } from '../schemas';

export function computePresentValue(input: PresentValueInput): PresentValueOutput {
  const { futureValue, rate, periods, compoundingFrequency } = input;

  if (futureValue <= 0) {
    throw new Error('Future value must be positive');
  }

  if (rate < 0) {
    throw new Error('Rate cannot be negative');
  }

  if (periods <= 0) {
    throw new Error('Periods must be positive');
  }

  if (compoundingFrequency <= 0) {
    throw new Error('Compounding frequency must be positive');
  }

  // Convert annual rate to periodic rate
  const periodicRate = rate / compoundingFrequency;
  const totalPeriods = periods * compoundingFrequency;

  // Calculate present value
  const presentValue = futureValue / Math.pow(1 + periodicRate, totalPeriods);

  return {
    presentValue,
    futureValue,
    rate,
    periods
  };
}
