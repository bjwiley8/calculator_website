import { CompoundInterestInput, CompoundInterestOutput } from '../schemas';
import { formatCurrency, formatPercentage } from '../format';

/**
 * Calculate compound interest using the formula:
 * A = P * (1 + r/n)^(n*t)
 * where:
 * A = final amount
 * P = principal
 * r = annual interest rate (as decimal)
 * n = number of times interest is compounded per year
 * t = time in years
 */
export function computeCompoundInterest(input: CompoundInterestInput): CompoundInterestOutput {
  const { principal, rate, time, compoundFrequency } = input;
  
  // Validate inputs
  if (principal <= 0) throw new Error('Principal must be positive');
  if (rate <= 0) throw new Error('Interest rate must be positive');
  if (time <= 0) throw new Error('Time must be positive');
  if (compoundFrequency <= 0) throw new Error('Compound frequency must be positive');
  
  // Calculate final amount
  const finalAmount = principal * Math.pow(1 + rate / compoundFrequency, compoundFrequency * time);
  
  // Calculate interest earned
  const interestEarned = finalAmount - principal;
  
  // Calculate effective annual rate
  const effectiveRate = Math.pow(1 + rate / compoundFrequency, compoundFrequency) - 1;
  
  return {
    finalAmount,
    interestEarned,
    effectiveRate
  };
}

/**
 * Calculate compound interest with different compounding frequencies
 */
export function calculateWithFrequency(
  principal: number, 
  rate: number, 
  time: number, 
  frequency: 'annually' | 'semiannually' | 'quarterly' | 'monthly' | 'daily' | 'continuously'
): CompoundInterestOutput {
  const frequencies = {
    annually: 1,
    semiannually: 2,
    quarterly: 4,
    monthly: 12,
    daily: 365,
    continuously: Infinity
  };
  
  const compoundFrequency = frequencies[frequency];
  
  if (compoundFrequency === Infinity) {
    // Continuous compounding: A = P * e^(rt)
    const finalAmount = principal * Math.exp(rate * time);
    const interestEarned = finalAmount - principal;
    const effectiveRate = Math.exp(rate) - 1;
    
    return {
      finalAmount,
      interestEarned,
      effectiveRate
    };
  }
  
  return computeCompoundInterest({
    principal,
    rate,
    time,
    compoundFrequency
  });
}

/**
 * Calculate time needed to reach a target amount
 */
export function calculateTimeToTarget(
  principal: number, 
  targetAmount: number, 
  rate: number, 
  compoundFrequency: number
): number {
  if (targetAmount <= principal) return 0;
  if (rate <= 0) return Infinity;
  
  return Math.log(targetAmount / principal) / (compoundFrequency * Math.log(1 + rate / compoundFrequency));
}

/**
 * Calculate principal needed to reach a target amount
 */
export function calculatePrincipalForTarget(
  targetAmount: number, 
  rate: number, 
  time: number, 
  compoundFrequency: number
): number {
  return targetAmount / Math.pow(1 + rate / compoundFrequency, compoundFrequency * time);
}

/**
 * Calculate rate needed to reach a target amount
 */
export function calculateRateForTarget(
  principal: number, 
  targetAmount: number, 
  time: number, 
  compoundFrequency: number
): number {
  if (targetAmount <= principal) return 0;
  if (time <= 0) return Infinity;
  
  return compoundFrequency * (Math.pow(targetAmount / principal, 1 / (compoundFrequency * time)) - 1);
}

/**
 * Calculate the rule of 72 (approximate time to double)
 */
export function ruleOf72(rate: number): number {
  return 72 / (rate * 100);
}

/**
 * Calculate the rule of 115 (approximate time to triple)
 */
export function ruleOf115(rate: number): number {
  return 115 / (rate * 100);
}

/**
 * Format compound interest results for display
 */
export function formatCompoundInterestResults(output: CompoundInterestOutput): {
  finalAmountFormatted: string;
  interestEarnedFormatted: string;
  effectiveRateFormatted: string;
} {
  return {
    finalAmountFormatted: formatCurrency(output.finalAmount),
    interestEarnedFormatted: formatCurrency(output.interestEarned),
    effectiveRateFormatted: formatPercentage(output.effectiveRate)
  };
}

/**
 * Generate a table of compound interest over time
 */
export function generateCompoundInterestTable(
  principal: number, 
  rate: number, 
  compoundFrequency: number, 
  years: number
): Array<{
  year: number;
  balance: number;
  interest: number;
  balanceFormatted: string;
  interestFormatted: string;
}> {
  const table = [];
  
  for (let year = 1; year <= years; year++) {
    const result = computeCompoundInterest({
      principal,
      rate,
      time: year,
      compoundFrequency
    });
    
    table.push({
      year,
      balance: result.finalAmount,
      interest: result.interestEarned,
      balanceFormatted: formatCurrency(result.finalAmount),
      interestFormatted: formatCurrency(result.interestEarned)
    });
  }
  
  return table;
}
