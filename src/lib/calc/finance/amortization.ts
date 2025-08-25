import { AmortizationInput, AmortizationOutput } from '../schemas';

export function computeAmortization(input: AmortizationInput): AmortizationOutput {
  const { principal, rate, term, paymentFrequency } = input;

  if (principal <= 0) {
    throw new Error('Principal must be positive');
  }

  if (rate <= 0) {
    throw new Error('Rate must be positive');
  }

  if (term <= 0) {
    throw new Error('Term must be positive');
  }

  // Convert annual rate to periodic rate
  const periodicRate = rate / paymentFrequency;
  const totalPayments = term * paymentFrequency;

  // Calculate periodic payment
  const periodicPayment = principal * (periodicRate * Math.pow(1 + periodicRate, totalPayments)) / 
                         (Math.pow(1 + periodicRate, totalPayments) - 1);

  // Generate amortization schedule
  const schedule = [];
  let remainingBalance = principal;
  let totalInterest = 0;

  for (let paymentNumber = 1; paymentNumber <= totalPayments; paymentNumber++) {
    const interestPayment = remainingBalance * periodicRate;
    const principalPayment = periodicPayment - interestPayment;
    remainingBalance = remainingBalance - principalPayment;
    totalInterest += interestPayment;

    if (remainingBalance < 0.01) remainingBalance = 0;

    schedule.push({
      paymentNumber,
      payment: periodicPayment,
      principal: principalPayment,
      interest: interestPayment,
      remainingBalance
    });
  }

  const totalPayment = periodicPayment * totalPayments;

  return {
    periodicPayment,
    totalPayment,
    totalInterest,
    totalPayments,
    schedule
  };
}
