import { PercentageChangeInput, PercentageChangeOutput } from '../schemas';
import { formatNumber, formatPercentage } from '../format';

/**
 * Calculate percentage change using the formula: (new - old) / old * 100
 * Handles edge cases like division by zero
 */
export function computePercentageChange(input: PercentageChangeInput): PercentageChangeOutput {
  const { oldValue, newValue } = input;
  
  // Calculate the absolute change
  const change = newValue - oldValue;
  
  // Calculate percentage change
  let percentageChange: number;
  let isIncrease: boolean;
  
  if (oldValue === 0) {
    // Handle division by zero
    if (newValue === 0) {
      percentageChange = 0;
      isIncrease = false;
    } else {
      // If old value is 0 and new value is not, it's an infinite increase
      percentageChange = newValue > 0 ? Infinity : -Infinity;
      isIncrease = newValue > 0;
    }
  } else {
    percentageChange = (change / oldValue) * 100;
    isIncrease = change > 0;
  }
  
  return {
    change,
    percentageChange,
    isIncrease
  };
}

/**
 * Calculate percentage increase
 */
export function calculatePercentageIncrease(oldValue: number, newValue: number): number {
  if (oldValue === 0) {
    return newValue > 0 ? Infinity : 0;
  }
  
  return Math.max(0, ((newValue - oldValue) / oldValue) * 100);
}

/**
 * Calculate percentage decrease
 */
export function calculatePercentageDecrease(oldValue: number, newValue: number): number {
  if (oldValue === 0) {
    return newValue < 0 ? Infinity : 0;
  }
  
  return Math.max(0, ((oldValue - newValue) / oldValue) * 100);
}

/**
 * Calculate the original value given the new value and percentage change
 */
export function calculateOriginalValue(newValue: number, percentageChange: number): number {
  if (percentageChange === 0) {
    return newValue;
  }
  
  return newValue / (1 + percentageChange / 100);
}

/**
 * Calculate the new value given the original value and percentage change
 */
export function calculateNewValue(oldValue: number, percentageChange: number): number {
  return oldValue * (1 + percentageChange / 100);
}

/**
 * Calculate compound percentage change over multiple periods
 */
export function calculateCompoundPercentageChange(
  initialValue: number, 
  percentageChanges: number[]
): {
  finalValue: number;
  totalPercentageChange: number;
  averagePercentageChange: number;
} {
  let currentValue = initialValue;
  
  for (const change of percentageChanges) {
    currentValue = currentValue * (1 + change / 100);
  }
  
  const totalPercentageChange = ((currentValue - initialValue) / initialValue) * 100;
  const averagePercentageChange = totalPercentageChange / percentageChanges.length;
  
  return {
    finalValue: currentValue,
    totalPercentageChange,
    averagePercentageChange
  };
}

/**
 * Calculate percentage difference between two values
 */
export function calculatePercentageDifference(value1: number, value2: number): number {
  const average = (value1 + value2) / 2;
  
  if (average === 0) {
    return value1 === value2 ? 0 : Infinity;
  }
  
  return Math.abs((value1 - value2) / average) * 100;
}

/**
 * Calculate percentage of a total
 */
export function calculatePercentageOfTotal(part: number, total: number): number {
  if (total === 0) {
    return part === 0 ? 0 : Infinity;
  }
  
  return (part / total) * 100;
}

/**
 * Calculate the part given the total and percentage
 */
export function calculatePartFromTotal(total: number, percentage: number): number {
  return (total * percentage) / 100;
}

/**
 * Calculate the total given the part and percentage
 */
export function calculateTotalFromPart(part: number, percentage: number): number {
  if (percentage === 0) {
    return 0;
  }
  
  return (part * 100) / percentage;
}

/**
 * Calculate percentage points (difference between two percentages)
 */
export function calculatePercentagePoints(percentage1: number, percentage2: number): number {
  return percentage1 - percentage2;
}

/**
 * Calculate relative percentage change (logarithmic)
 */
export function calculateRelativePercentageChange(oldValue: number, newValue: number): number {
  if (oldValue <= 0 || newValue <= 0) {
    return 0;
  }
  
  return Math.log(newValue / oldValue) * 100;
}

/**
 * Calculate percentage change with different base values
 */
export function calculatePercentageChangeWithBase(
  newValue: number, 
  baseValue: number
): number {
  if (baseValue === 0) {
    return newValue === 0 ? 0 : (newValue > 0 ? Infinity : -Infinity);
  }
  
  return ((newValue - baseValue) / baseValue) * 100;
}

/**
 * Calculate percentage change over time periods
 */
export function calculatePercentageChangeOverTime(
  values: number[], 
  timePeriods: string[]
): Array<{
  period: string;
  value: number;
  change: number;
  percentageChange: number;
  isIncrease: boolean;
}> {
  const results = [];
  
  for (let i = 0; i < values.length; i++) {
    if (i === 0) {
      results.push({
        period: timePeriods[i],
        value: values[i],
        change: 0,
        percentageChange: 0,
        isIncrease: false
      });
    } else {
      const result = computePercentageChange({
        oldValue: values[i - 1],
        newValue: values[i]
      });
      
      results.push({
        period: timePeriods[i],
        value: values[i],
        change: result.change,
        percentageChange: result.percentageChange,
        isIncrease: result.isIncrease
      });
    }
  }
  
  return results;
}

/**
 * Calculate cumulative percentage change
 */
export function calculateCumulativePercentageChange(
  initialValue: number, 
  finalValue: number
): number {
  if (initialValue === 0) {
    return finalValue === 0 ? 0 : (finalValue > 0 ? Infinity : -Infinity);
  }
  
  return ((finalValue - initialValue) / initialValue) * 100;
}

/**
 * Calculate percentage change with confidence intervals (simplified)
 */
export function calculatePercentageChangeWithConfidence(
  oldValue: number, 
  newValue: number, 
  confidenceLevel: number = 0.95
): {
  percentageChange: number;
  lowerBound: number;
  upperBound: number;
  confidenceLevel: number;
} {
  const result = computePercentageChange({ oldValue, newValue });
  
  // Simplified confidence interval calculation
  // In practice, this would require standard errors and sample sizes
  const marginOfError = Math.abs(result.percentageChange) * 0.1; // 10% of the change
  
  return {
    percentageChange: result.percentageChange,
    lowerBound: result.percentageChange - marginOfError,
    upperBound: result.percentageChange + marginOfError,
    confidenceLevel
  };
}

/**
 * Format percentage change results for display
 */
export function formatPercentageChangeResults(output: PercentageChangeOutput): {
  changeFormatted: string;
  percentageChangeFormatted: string;
  directionFormatted: string;
} {
  let directionFormatted: string;
  
  if (output.percentageChange === Infinity) {
    directionFormatted = 'Infinite increase';
  } else if (output.percentageChange === -Infinity) {
    directionFormatted = 'Infinite decrease';
  } else if (output.isIncrease) {
    directionFormatted = 'Increase';
  } else if (output.percentageChange === 0) {
    directionFormatted = 'No change';
  } else {
    directionFormatted = 'Decrease';
  }
  
  return {
    changeFormatted: formatNumber(output.change, { precision: 2 }),
    percentageChangeFormatted: formatPercentage(Math.abs(output.percentageChange) / 100, { precision: 2 }),
    directionFormatted
  };
}
