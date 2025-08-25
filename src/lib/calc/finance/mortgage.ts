import { MortgageInput, MortgageOutput } from '../schemas';
import { formatCurrency } from '../format';

/**
 * Calculate mortgage payment using the PMT formula
 * PMT = P * r * (1+r)^n / ((1+r)^n - 1)
 * where r = APR/12 and n = termMonths
 */
export function computeMortgage(input: MortgageInput): MortgageOutput {
  const { principal, apr, termMonths, tax = 0, insurance = 0, pmi = 0 } = input;
  
  // Validate inputs
  if (principal <= 0) throw new Error('Principal must be positive');
  if (apr <= 0) throw new Error('APR must be positive');
  if (termMonths <= 0) throw new Error('Term must be positive');
  
  // Monthly interest rate
  const monthlyRate = apr / 12;
  
  // Calculate monthly payment using PMT formula
  const monthlyPrincipalAndInterest = principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths) / 
                                      (Math.pow(1 + monthlyRate, termMonths) - 1);
  
  // Convert annual escrow items to monthly
  const monthlyTax = tax / 12;
  const monthlyInsurance = insurance / 12;
  const monthlyPMI = pmi / 12;
  
  // Calculate total monthly payment
  const monthlyPayment = monthlyPrincipalAndInterest + monthlyTax + monthlyInsurance + monthlyPMI;
  
  // Calculate total payments
  const totalPayment = monthlyPayment * termMonths;
  const totalInterest = (monthlyPrincipalAndInterest * termMonths) - principal;
  
  // Generate amortization schedule
  const schedule = generateAmortizationSchedule(principal, monthlyRate, monthlyPrincipalAndInterest, termMonths);
  
  return {
    monthlyPayment,
    monthlyPrincipalAndInterest,
    monthlyTax,
    monthlyInsurance,
    monthlyPMI,
    totalPayment,
    totalInterest,
    schedule
  };
}

/**
 * Generate complete amortization schedule
 */
function generateAmortizationSchedule(
  principal: number, 
  monthlyRate: number, 
  payment: number, 
  termMonths: number
): Array<{paymentNumber: number; payment: number; principal: number; interest: number; remainingBalance: number}> {
  const schedule = [];
  let balance = principal;
  
  for (let month = 1; month <= termMonths; month++) {
    const interest = balance * monthlyRate;
    const principalPaid = payment - interest;
    balance = balance - principalPaid;
    
    // Ensure balance doesn't go negative due to rounding
    if (balance < 0.01) balance = 0;
    
    schedule.push({
      paymentNumber: month,
      payment,
      principal: principalPaid,
      interest,
      remainingBalance: balance
    });
  }
  
  return schedule;
}

/**
 * Calculate just the monthly payment (without escrow)
 */
export function calculateMonthlyPayment(principal: number, apr: number, termMonths: number): number {
  const monthlyRate = apr / 12;
  return principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths) / 
         (Math.pow(1 + monthlyRate, termMonths) - 1);
}

/**
 * Calculate total interest paid
 */
export function calculateTotalInterest(principal: number, monthlyPayment: number, termMonths: number): number {
  return (monthlyPayment * termMonths) - principal;
}

/**
 * Calculate loan-to-value ratio
 */
export function calculateLTV(loanAmount: number, propertyValue: number): number {
  return (loanAmount / propertyValue) * 100;
}

/**
 * Calculate debt-to-income ratio
 */
export function calculateDTI(monthlyDebtPayments: number, monthlyIncome: number): number {
  return (monthlyDebtPayments / monthlyIncome) * 100;
}

/**
 * Format mortgage results for display
 */
export function formatMortgageResults(output: MortgageOutput): {
  monthlyPaymentFormatted: string;
  totalPaymentFormatted: string;
  totalInterestFormatted: string;
  scheduleFormatted: Array<{
    month: number;
    paymentFormatted: string;
    principalFormatted: string;
    interestFormatted: string;
    balanceFormatted: string;
  }>;
} {
  return {
    monthlyPaymentFormatted: formatCurrency(output.monthlyPayment),
    totalPaymentFormatted: formatCurrency(output.totalPayment),
    totalInterestFormatted: formatCurrency(output.totalInterest),
    scheduleFormatted: output.schedule.map(row => ({
      month: row.month,
      paymentFormatted: formatCurrency(row.payment),
      principalFormatted: formatCurrency(row.principal),
      interestFormatted: formatCurrency(row.interest),
      balanceFormatted: formatCurrency(row.balance)
    }))
  };
}
