import { FutureValueInput, FutureValueOutput } from '../schemas';

export function computeFutureValue(input: FutureValueInput): FutureValueOutput {
  const { presentValue, rate, periods, compoundingFrequency } = input;

  if (presentValue <= 0) {
    throw new Error('Present value must be positive');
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

  // Calculate future value
  const futureValue = presentValue * Math.pow(1 + periodicRate, totalPeriods);

  return {
    futureValue,
    presentValue,
    rate,
    periods
  };
}
