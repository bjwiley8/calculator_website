import { SavingsInput, SavingsOutput } from '../schemas';
import { formatCurrency, formatPercentage } from '../format';

/**
 * Calculate future value of recurring deposits using the formula:
 * FV = d * [((1 + r/m)^(m*t) - 1)/(r/m)]
 * where:
 * FV = future value
 * d = deposit amount
 * r = annual interest rate (as decimal)
 * m = number of times interest is compounded per year
 * t = time in years
 * 
 * For deposits at the start of period, multiply by (1 + r/m)
 */
export function computeSavings(input: SavingsInput): SavingsOutput {
  const { deposit, rate, time, compoundFrequency, depositType } = input;
  
  // Validate inputs
  if (deposit <= 0) throw new Error('Deposit amount must be positive');
  if (rate <= 0) throw new Error('Interest rate must be positive');
  if (time <= 0) throw new Error('Time must be positive');
  if (compoundFrequency <= 0) throw new Error('Compound frequency must be positive');
  
  const monthlyRate = rate / compoundFrequency;
  const totalPeriods = compoundFrequency * time;
  
  // Calculate future value of recurring deposits
  let futureValue: number;
  
  if (monthlyRate === 0) {
    // Simple case: no interest
    futureValue = deposit * totalPeriods;
  } else {
    // Compound interest formula
    const numerator = Math.pow(1 + monthlyRate, totalPeriods) - 1;
    const denominator = monthlyRate;
    futureValue = deposit * (numerator / denominator);
    
    // If deposits are at start of period, multiply by (1 + r/m)
    if (depositType === 'start') {
      futureValue *= (1 + monthlyRate);
    }
  }
  
  // Calculate total deposits
  const totalDeposits = deposit * totalPeriods;
  
  // Calculate interest earned
  const interestEarned = futureValue - totalDeposits;
  
  return {
    finalAmount: futureValue,
    totalDeposits,
    interestEarned
  };
}

/**
 * Calculate savings with different deposit frequencies
 */
export function calculateWithFrequency(
  deposit: number, 
  rate: number, 
  time: number, 
  depositType: 'end' | 'start',
  frequency: 'annually' | 'semiannually' | 'quarterly' | 'monthly' | 'weekly' | 'daily'
): SavingsOutput {
  const frequencies = {
    annually: 1,
    semiannually: 2,
    quarterly: 4,
    monthly: 12,
    weekly: 52,
    daily: 365
  };
  
  const compoundFrequency = frequencies[frequency];
  
  return computeSavings({
    deposit,
    rate,
    time,
    compoundFrequency,
    depositType
  });
}

/**
 * Calculate deposit amount needed to reach a target
 */
export function calculateDepositForTarget(
  targetAmount: number, 
  rate: number, 
  time: number, 
  compoundFrequency: number, 
  depositType: 'end' | 'start'
): number {
  if (targetAmount <= 0) return 0;
  if (rate <= 0) return targetAmount / (compoundFrequency * time);
  if (time <= 0) return Infinity;
  
  const monthlyRate = rate / compoundFrequency;
  const totalPeriods = compoundFrequency * time;
  
  if (monthlyRate === 0) {
    return targetAmount / totalPeriods;
  }
  
  const numerator = Math.pow(1 + monthlyRate, totalPeriods) - 1;
  const denominator = monthlyRate;
  let deposit = targetAmount / (numerator / denominator);
  
  // If deposits are at start of period, divide by (1 + r/m)
  if (depositType === 'start') {
    deposit /= (1 + monthlyRate);
  }
  
  return deposit;
}

/**
 * Calculate time needed to reach a target amount
 */
export function calculateTimeToTarget(
  deposit: number, 
  targetAmount: number, 
  rate: number, 
  compoundFrequency: number, 
  depositType: 'end' | 'start'
): number {
  if (targetAmount <= 0) return 0;
  if (deposit <= 0) return Infinity;
  if (rate <= 0) return targetAmount / deposit / compoundFrequency;
  
  const monthlyRate = rate / compoundFrequency;
  
  if (monthlyRate === 0) {
    return targetAmount / deposit / compoundFrequency;
  }
  
  // Adjust target for start-of-period deposits
  let adjustedTarget = targetAmount;
  if (depositType === 'start') {
    adjustedTarget /= (1 + monthlyRate);
  }
  
  // Solve for time using logarithms
  const ratio = adjustedTarget * monthlyRate / deposit + 1;
  const time = Math.log(ratio) / (compoundFrequency * Math.log(1 + monthlyRate));
  
  return Math.max(0, time);
}

/**
 * Calculate rate needed to reach a target amount
 */
export function calculateRateForTarget(
  deposit: number, 
  targetAmount: number, 
  time: number, 
  compoundFrequency: number, 
  depositType: 'end' | 'start'
): number {
  if (targetAmount <= 0) return 0;
  if (deposit <= 0) return Infinity;
  if (time <= 0) return Infinity;
  
  const totalPeriods = compoundFrequency * time;
  
  // Adjust target for start-of-period deposits
  let adjustedTarget = targetAmount;
  if (depositType === 'start') {
    // This is a simplified approximation
    adjustedTarget = targetAmount / 1.01; // Rough adjustment
  }
  
  // For zero interest case
  if (adjustedTarget <= deposit * totalPeriods) {
    return 0;
  }
  
  // Use iterative approach to find rate
  let low = 0;
  let high = 1; // 100% rate
  let mid: number;
  
  for (let i = 0; i < 100; i++) {
    mid = (low + high) / 2;
    const testResult = computeSavings({
      deposit,
      rate: mid,
      time,
      compoundFrequency,
      depositType
    });
    
    if (Math.abs(testResult.finalAmount - targetAmount) < 0.01) {
      break;
    }
    
    if (testResult.finalAmount < targetAmount) {
      low = mid;
    } else {
      high = mid;
    }
  }
  
  return mid;
}

/**
 * Generate a savings table over time
 */
export function generateSavingsTable(
  deposit: number, 
  rate: number, 
  compoundFrequency: number, 
  years: number, 
  depositType: 'end' | 'start'
): Array<{
  year: number;
  balance: number;
  deposits: number;
  interest: number;
  balanceFormatted: string;
  depositsFormatted: string;
  interestFormatted: string;
}> {
  const table = [];
  
  for (let year = 1; year <= years; year++) {
    const result = computeSavings({
      deposit,
      rate,
      time: year,
      compoundFrequency,
      depositType
    });
    
    table.push({
      year,
      balance: result.finalAmount,
      deposits: result.totalDeposits,
      interest: result.interestEarned,
      balanceFormatted: formatCurrency(result.finalAmount),
      depositsFormatted: formatCurrency(result.totalDeposits),
      interestFormatted: formatCurrency(result.interestEarned)
    });
  }
  
  return table;
}

/**
 * Calculate the impact of different deposit frequencies
 */
export function compareDepositFrequencies(
  annualDeposit: number, 
  rate: number, 
  time: number, 
  depositType: 'end' | 'start'
): Array<{
  frequency: string;
  depositAmount: number;
  result: SavingsOutput;
  depositAmountFormatted: string;
  finalAmountFormatted: string;
  interestFormatted: string;
}> {
  const frequencies = [
    { name: 'Annually', periods: 1 },
    { name: 'Semiannually', periods: 2 },
    { name: 'Quarterly', periods: 4 },
    { name: 'Monthly', periods: 12 },
    { name: 'Weekly', periods: 52 },
    { name: 'Daily', periods: 365 }
  ];
  
  return frequencies.map(freq => {
    const depositAmount = annualDeposit / freq.periods;
    const result = computeSavings({
      deposit: depositAmount,
      rate,
      time,
      compoundFrequency: freq.periods,
      depositType
    });
    
    return {
      frequency: freq.name,
      depositAmount,
      result,
      depositAmountFormatted: formatCurrency(depositAmount),
      finalAmountFormatted: formatCurrency(result.finalAmount),
      interestFormatted: formatCurrency(result.interestEarned)
    };
  });
}

/**
 * Format savings results for display
 */
export function formatSavingsResults(output: SavingsOutput): {
  finalAmountFormatted: string;
  totalDepositsFormatted: string;
  interestEarnedFormatted: string;
} {
  return {
    finalAmountFormatted: formatCurrency(output.finalAmount),
    totalDepositsFormatted: formatCurrency(output.totalDeposits),
    interestEarnedFormatted: formatCurrency(output.interestEarned)
  };
}
