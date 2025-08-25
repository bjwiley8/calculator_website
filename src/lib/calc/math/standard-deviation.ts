import { StandardDeviationInput, StandardDeviationOutput } from '../schemas';

export function computeStandardDeviation(input: StandardDeviationInput): StandardDeviationOutput {
  const { numbers, population } = input;

  if (!numbers || numbers.length === 0) {
    throw new Error('At least one number is required');
  }

  const n = numbers.length;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  const mean = sum / n;

  // Calculate variance
  const squaredDifferences = numbers.map(num => Math.pow(num - mean, 2));
  const sumSquaredDifferences = squaredDifferences.reduce((acc, num) => acc + num, 0);
  
  // Use n for population, n-1 for sample
  const divisor = population ? n : n - 1;
  const variance = sumSquaredDifferences / divisor;
  const standardDeviation = Math.sqrt(variance);

  return {
    mean: Math.round(mean * 10000) / 10000,
    variance: Math.round(variance * 10000) / 10000,
    standardDeviation: Math.round(standardDeviation * 10000) / 10000,
    population,
    count: n
  };
}
