import { LoanComparisonInput, LoanComparisonOutput } from '../schemas';

export function computeLoanComparison(input: LoanComparisonInput): LoanComparisonOutput {
  const { loans } = input;

  if (!loans || loans.length === 0) {
    throw new Error('At least one loan must be provided');
  }

  const comparisons = loans.map(loan => {
    const monthlyRate = loan.apr / 12;
    const monthlyPayment = loan.principal * monthlyRate * Math.pow(1 + monthlyRate, loan.termMonths) /
                          (Math.pow(1 + monthlyRate, loan.termMonths) - 1);
    
    const totalPayment = monthlyPayment * loan.termMonths;
    const totalInterest = totalPayment - loan.principal;
    
    return {
      id: loan.id,
      monthlyPayment,
      totalPayment,
      totalInterest,
      effectiveRate: Math.pow(1 + loan.apr, 1) - 1
    };
  });

  // Sort by total payment (lowest first)
  const sortedByTotalPayment = [...comparisons].sort((a, b) => a.totalPayment - b.totalPayment);
  
  // Sort by monthly payment (lowest first)
  const sortedByMonthlyPayment = [...comparisons].sort((a, b) => a.monthlyPayment - b.monthlyPayment);
  
  // Sort by total interest (lowest first)
  const sortedByTotalInterest = [...comparisons].sort((a, b) => a.totalInterest - b.totalInterest);

  return {
    comparisons,
    bestByTotalPayment: sortedByTotalPayment[0],
    bestByMonthlyPayment: sortedByMonthlyPayment[0],
    bestByTotalInterest: sortedByTotalInterest[0],
    summary: {
      totalPayments: comparisons.map(c => c.totalPayment),
      totalInterests: comparisons.map(c => c.totalInterest),
      monthlyPayments: comparisons.map(c => c.monthlyPayment)
    }
  };
}
