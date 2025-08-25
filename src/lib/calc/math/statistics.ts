import { StatisticsInput, StatisticsOutput } from '../schemas';

export function computeStatistics(input: StatisticsInput): StatisticsOutput {
  const { numbers } = input;

  if (!numbers || numbers.length === 0) {
    throw new Error('At least one number is required');
  }

  const sortedNumbers = [...numbers].sort((a, b) => a - b);
  const n = numbers.length;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  const mean = sum / n;
  
  // Variance and standard deviation
  const variance = numbers.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0) / n;
  const standardDeviation = Math.sqrt(variance);
  
  // Median
  const median = n % 2 === 0 
    ? (sortedNumbers[n/2 - 1] + sortedNumbers[n/2]) / 2
    : sortedNumbers[Math.floor(n/2)];
  
  // Mode
  const frequency: Record<number, number> = {};
  numbers.forEach(num => {
    frequency[num] = (frequency[num] || 0) + 1;
  });
  const maxFreq = Math.max(...Object.values(frequency));
  const mode = Object.keys(frequency)
    .filter(key => frequency[Number(key)] === maxFreq)
    .map(Number);

  return {
    count: n,
    sum,
    mean,
    median,
    mode,
    min: sortedNumbers[0],
    max: sortedNumbers[n - 1],
    range: sortedNumbers[n - 1] - sortedNumbers[0],
    variance,
    standardDeviation,
    sortedNumbers
  };
}
