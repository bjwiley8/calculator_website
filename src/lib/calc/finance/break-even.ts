import { BreakEvenInput, BreakEvenOutput } from '../schemas';

export function computeBreakEven(input: BreakEvenInput): BreakEvenOutput {
  const { fixedCosts, variableCosts, sellingPrice } = input;

  if (fixedCosts < 0) {
    throw new Error('Fixed costs cannot be negative');
  }

  if (variableCosts < 0) {
    throw new Error('Variable costs cannot be negative');
  }

  if (sellingPrice <= 0) {
    throw new Error('Selling price must be positive');
  }

  if (sellingPrice <= variableCosts) {
    throw new Error('Selling price must be greater than variable costs');
  }

  const contributionMargin = sellingPrice - variableCosts;
  const contributionMarginRatio = contributionMargin / sellingPrice;
  const breakEvenUnits = fixedCosts / contributionMargin;
  const breakEvenRevenue = breakEvenUnits * sellingPrice;

  return {
    breakEvenUnits,
    breakEvenRevenue,
    contributionMargin,
    contributionMarginRatio
  };
}
