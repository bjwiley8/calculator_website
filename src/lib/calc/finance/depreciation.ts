import { DepreciationInput, DepreciationOutput } from '../schemas';

export function computeDepreciation(input: DepreciationInput): DepreciationOutput {
  const { initialValue, salvageValue, usefulLife, method } = input;

  if (initialValue <= 0) {
    throw new Error('Initial value must be positive');
  }

  if (salvageValue < 0) {
    throw new Error('Salvage value cannot be negative');
  }

  if (usefulLife <= 0) {
    throw new Error('Useful life must be positive');
  }

  if (salvageValue >= initialValue) {
    throw new Error('Salvage value must be less than initial value');
  }

  let annualDepreciation = 0;
  const depreciationSchedule: Array<{ year: number; depreciation: number; bookValue: number }> = [];

  switch (method) {
    case 'straight-line':
      annualDepreciation = (initialValue - salvageValue) / usefulLife;
      for (let year = 1; year <= usefulLife; year++) {
        const bookValue = initialValue - (annualDepreciation * year);
        depreciationSchedule.push({
          year,
          depreciation: annualDepreciation,
          bookValue: Math.max(bookValue, salvageValue)
        });
      }
      break;

    case 'declining-balance':
      const rate = 2 / usefulLife; // Double declining balance
      let bookValue = initialValue;
      for (let year = 1; year <= usefulLife; year++) {
        const depreciation = bookValue * rate;
        bookValue = Math.max(bookValue - depreciation, salvageValue);
        depreciationSchedule.push({
          year,
          depreciation: Math.min(depreciation, bookValue + depreciation - salvageValue),
          bookValue
        });
      }
      annualDepreciation = depreciationSchedule[0].depreciation;
      break;

    case 'sum-of-years':
      const sumOfYears = (usefulLife * (usefulLife + 1)) / 2;
      for (let year = 1; year <= usefulLife; year++) {
        const depreciation = ((usefulLife - year + 1) / sumOfYears) * (initialValue - salvageValue);
        const bookValue = initialValue - depreciationSchedule.reduce((sum, item) => sum + item.depreciation, 0) - depreciation;
        depreciationSchedule.push({
          year,
          depreciation,
          bookValue: Math.max(bookValue, salvageValue)
        });
      }
      annualDepreciation = depreciationSchedule[0].depreciation;
      break;
  }

  const totalDepreciation = initialValue - salvageValue;

  return {
    annualDepreciation,
    totalDepreciation,
    bookValue: salvageValue,
    depreciationSchedule
  };
}
