import { DateDiffInput, DateDiffOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Calculate the difference between two dates
 */
export function computeDateDiff(input: DateDiffInput): DateDiffOutput {
  const { startDate, endDate } = input;
  
  // Validate inputs
  if (!startDate || !endDate) {
    throw new Error('Both start and end dates are required');
  }
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error('Invalid date format');
  }
  
  // Calculate total days difference
  const timeDiff = end.getTime() - start.getTime();
  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  
  // Calculate years, months, and remaining days
  const { years, months, remainingDays } = calculateYearMonthDay(start, end);
  
  // Calculate business days
  const businessDays = calculateBusinessDays(start, end);
  
  return {
    days,
    months,
    years,
    businessDays
  };
}

/**
 * Calculate years, months, and days between two dates
 */
function calculateYearMonthDay(start: Date, end: Date): {
  years: number;
  months: number;
  remainingDays: number;
} {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let remainingDays = end.getDate() - start.getDate();
  
  // Adjust for negative months
  if (months < 0) {
    years--;
    months += 12;
  }
  
  // Adjust for negative days
  if (remainingDays < 0) {
    months--;
    if (months < 0) {
      years--;
      months += 12;
    }
    
    // Get the last day of the previous month
    const lastMonth = new Date(end.getFullYear(), end.getMonth(), 0);
    remainingDays += lastMonth.getDate();
  }
  
  return { years, months, remainingDays };
}

/**
 * Calculate business days between two dates
 * Excludes weekends and optionally holidays
 */
function calculateBusinessDays(start: Date, end: Date): number {
  let businessDays = 0;
  const current = new Date(start);
  
  // Ensure we're working with the start of the day
  current.setHours(0, 0, 0, 0);
  const endDate = new Date(end);
  endDate.setHours(0, 0, 0, 0);
  
  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    
    // 0 = Sunday, 6 = Saturday
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      businessDays++;
    }
    
    // Move to next day
    current.setDate(current.getDate() + 1);
  }
  
  return businessDays;
}

/**
 * Calculate business days with custom weekend days
 */
export function calculateBusinessDaysCustom(
  start: Date, 
  end: Date, 
  weekendDays: number[] = [0, 6] // Sunday and Saturday by default
): number {
  let businessDays = 0;
  const current = new Date(start);
  
  // Ensure we're working with the start of the day
  current.setHours(0, 0, 0, 0);
  const endDate = new Date(end);
  endDate.setHours(0, 0, 0, 0);
  
  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    
    if (!weekendDays.includes(dayOfWeek)) {
      businessDays++;
    }
    
    // Move to next day
    current.setDate(current.getDate() + 1);
  }
  
  return businessDays;
}

/**
 * Calculate business days excluding holidays
 */
export function calculateBusinessDaysWithHolidays(
  start: Date, 
  end: Date, 
  holidays: Date[] = []
): number {
  let businessDays = calculateBusinessDays(start, end);
  
  // Subtract holidays that fall on business days
  for (const holiday of holidays) {
    const dayOfWeek = holiday.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not weekend
      if (holiday >= start && holiday <= end) {
        businessDays--;
      }
    }
  }
  
  return Math.max(0, businessDays);
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Subtract days from a date
 */
export function subtractDays(date: Date, days: number): Date {
  return addDays(date, -days);
}

/**
 * Add business days to a date
 */
export function addBusinessDays(date: Date, businessDays: number): Date {
  let result = new Date(date);
  let addedDays = 0;
  
  while (addedDays < businessDays) {
    result.setDate(result.getDate() + 1);
    const dayOfWeek = result.getDay();
    
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not weekend
      addedDays++;
    }
  }
  
  return result;
}

/**
 * Subtract business days from a date
 */
export function subtractBusinessDays(date: Date, businessDays: number): Date {
  let result = new Date(date);
  let subtractedDays = 0;
  
  while (subtractedDays < businessDays) {
    result.setDate(result.getDate() - 1);
    const dayOfWeek = result.getDay();
    
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not weekend
      subtractedDays++;
    }
  }
  
  return result;
}

/**
 * Calculate age from birth date
 */
export function calculateAge(birthDate: Date, currentDate: Date = new Date()): {
  years: number;
  months: number;
  days: number;
  totalDays: number;
} {
  const diff = computeDateDiff({
    startDate: birthDate.toISOString().split('T')[0],
    endDate: currentDate.toISOString().split('T')[0]
  });
  
  return {
    years: diff.years,
    months: diff.months,
    days: diff.days,
    totalDays: diff.days
  };
}

/**
 * Calculate working hours between two dates
 */
export function calculateWorkingHours(
  start: Date, 
  end: Date, 
  workStartHour: number = 9, 
  workEndHour: number = 17,
  weekendDays: number[] = [0, 6]
): number {
  let workingHours = 0;
  const current = new Date(start);
  
  // Ensure we're working with the start of the day
  current.setHours(0, 0, 0, 0);
  const endDate = new Date(end);
  endDate.setHours(0, 0, 0, 0);
  
  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    
    if (!weekendDays.includes(dayOfWeek)) {
      // Calculate hours for this day
      let dayStart = new Date(current);
      let dayEnd = new Date(current);
      
      if (current.toDateString() === start.toDateString()) {
        // First day - start from actual start time
        dayStart = new Date(start);
      } else {
        dayStart.setHours(workStartHour, 0, 0, 0);
      }
      
      if (current.toDateString() === end.toDateString()) {
        // Last day - end at actual end time
        dayEnd = new Date(end);
      } else {
        dayEnd.setHours(workEndHour, 0, 0, 0);
      }
      
      const hoursDiff = (dayEnd.getTime() - dayStart.getTime()) / (1000 * 60 * 60);
      workingHours += Math.max(0, hoursDiff);
    }
    
    // Move to next day
    current.setDate(current.getDate() + 1);
  }
  
  return workingHours;
}

/**
 * Calculate time until a specific date
 */
export function calculateTimeUntil(targetDate: Date, currentDate: Date = new Date()): {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const timeDiff = targetDate.getTime() - currentDate.getTime();
  
  if (timeDiff < 0) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };
  }
  
  const seconds = Math.floor(timeDiff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  const dateDiff = computeDateDiff({
    startDate: currentDate.toISOString().split('T')[0],
    endDate: targetDate.toISOString().split('T')[0]
  });
  
  return {
    years: dateDiff.years,
    months: dateDiff.months,
    days: dateDiff.days,
    hours: hours % 24,
    minutes: minutes % 60,
    seconds: seconds % 60
  };
}

/**
 * Check if a date is a business day
 */
export function isBusinessDay(date: Date, weekendDays: number[] = [0, 6]): boolean {
  const dayOfWeek = date.getDay();
  return !weekendDays.includes(dayOfWeek);
}

/**
 * Get the next business day
 */
export function getNextBusinessDay(date: Date, weekendDays: number[] = [0, 6]): Date {
  let nextDay = new Date(date);
  
  do {
    nextDay.setDate(nextDay.getDate() + 1);
  } while (weekendDays.includes(nextDay.getDay()));
  
  return nextDay;
}

/**
 * Get the previous business day
 */
export function getPreviousBusinessDay(date: Date, weekendDays: number[] = [0, 6]): Date {
  let prevDay = new Date(date);
  
  do {
    prevDay.setDate(prevDay.getDate() - 1);
  } while (weekendDays.includes(prevDay.getDay()));
  
  return prevDay;
}

/**
 * Calculate fiscal year
 */
export function calculateFiscalYear(
  date: Date, 
  fiscalYearStart: number = 7 // July (0-indexed)
): {
  fiscalYear: number;
  fiscalQuarter: number;
  fiscalMonth: number;
} {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  let fiscalYear: number;
  let fiscalMonth: number;
  
  if (month >= fiscalYearStart) {
    fiscalYear = year + 1;
    fiscalMonth = month - fiscalYearStart + 1;
  } else {
    fiscalYear = year;
    fiscalMonth = month + (12 - fiscalYearStart) + 1;
  }
  
  const fiscalQuarter = Math.ceil(fiscalMonth / 3);
  
  return {
    fiscalYear,
    fiscalQuarter,
    fiscalMonth
  };
}

/**
 * Format date difference results for display
 */
export function formatDateDiffResults(output: DateDiffOutput): {
  daysFormatted: string;
  monthsFormatted: string;
  yearsFormatted: string;
  businessDaysFormatted: string;
} {
  return {
    daysFormatted: formatNumber(output.days, { precision: 0 }),
    monthsFormatted: formatNumber(output.months, { precision: 0 }),
    yearsFormatted: formatNumber(output.years, { precision: 0 }),
    businessDaysFormatted: formatNumber(output.businessDays, { precision: 0 })
  };
}
