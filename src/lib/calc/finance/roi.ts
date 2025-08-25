import { ROIInput, ROIOutput } from '../schemas';

export function computeROI(input: ROIInput): ROIOutput {
  const { initialInvestment, finalValue, timePeriod } = input;

  if (initialInvestment <= 0) {
    throw new Error('Initial investment must be positive');
  }

  if (timePeriod <= 0) {
    throw new Error('Time period must be positive');
  }

  const totalReturn = finalValue - initialInvestment;
  const roi = (totalReturn / initialInvestment) * 100;
  const annualizedROI = Math.pow(1 + roi / 100, 1 / timePeriod) - 1;
  const annualizedROIPercentage = annualizedROI * 100;

  return {
    totalReturn,
    roi,
    annualizedROI: annualizedROIPercentage,
    profitMargin: (totalReturn / finalValue) * 100,
    timePeriod
  };
}
