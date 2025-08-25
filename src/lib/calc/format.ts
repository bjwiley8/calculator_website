// Formatting utilities for OpenCalc Pro
// Handles rounding, significant digits, and number display

export interface FormatOptions {
  precision?: number;        // Number of decimal places
  significantDigits?: number; // Number of significant digits
  useScientific?: boolean;   // Use scientific notation for large/small numbers
  showTrailingZeros?: boolean; // Show trailing zeros
  locale?: string;           // Locale for number formatting
  currency?: string;         // Currency symbol
}

const DEFAULT_OPTIONS: FormatOptions = {
  precision: 2,
  significantDigits: undefined,
  useScientific: false,
  showTrailingZeros: false,
  locale: 'en-US',
  currency: '$'
};

/**
 * Format a number according to the specified options
 */
export function formatNumber(value: number, options: FormatOptions = {}): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  // Handle special cases
  if (!isFinite(value)) {
    if (isNaN(value)) return 'NaN';
    return value > 0 ? '∞' : '-∞';
  }
  
  // Use significant digits if specified
  if (opts.significantDigits !== undefined) {
    return formatSignificantDigits(value, opts.significantDigits, opts);
  }
  
  // Use scientific notation if requested or for very large/small numbers
  if (opts.useScientific || Math.abs(value) >= 1e6 || (Math.abs(value) < 1e-3 && value !== 0)) {
    return value.toExponential(opts.precision);
  }
  
  // Regular decimal formatting
  const rounded = roundToPrecision(value, opts.precision);
  
  if (opts.showTrailingZeros) {
    return rounded.toFixed(opts.precision);
  }
  
  return rounded.toString();
}

/**
 * Format a number with a specific number of significant digits
 */
export function formatSignificantDigits(value: number, sigFigs: number, options: FormatOptions = {}): string {
  if (value === 0) return '0';
  
  const magnitude = Math.floor(Math.log10(Math.abs(value))) + 1;
  const precision = sigFigs - magnitude;
  
  if (precision <= 0) {
    // Round to whole number
    return Math.round(value).toString();
  }
  
  return roundToPrecision(value, precision).toFixed(precision);
}

/**
 * Round a number to a specific precision
 */
export function roundToPrecision(value: number, precision: number): number {
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}

/**
 * Format a percentage value
 */
export function formatPercentage(value: number, options: FormatOptions = {}): string {
  const formatted = formatNumber(value * 100, options);
  return `${formatted}%`;
}

/**
 * Format a currency value
 */
export function formatCurrency(value: number, options: FormatOptions = {}): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const formatted = formatNumber(value, { ...opts, precision: 2 });
  return `${opts.currency}${formatted}`;
}

/**
 * Format a large number with appropriate suffixes (K, M, B, T)
 */
export function formatCompactNumber(value: number, options: FormatOptions = {}): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  if (Math.abs(value) < 1000) {
    return formatNumber(value, opts);
  }
  
  const suffixes = [
    { value: 1e12, symbol: 'T' },
    { value: 1e9, symbol: 'B' },
    { value: 1e6, symbol: 'M' },
    { value: 1e3, symbol: 'K' }
  ];
  
  for (const suffix of suffixes) {
    if (Math.abs(value) >= suffix.value) {
      const scaled = value / suffix.value;
      return `${formatNumber(scaled, opts)}${suffix.symbol}`;
    }
  }
  
  return formatNumber(value, opts);
}

/**
 * Format a duration in seconds to a human-readable format
 */
export function formatDuration(seconds: number, options: FormatOptions = {}): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  if (seconds < 60) {
    return `${Math.round(seconds)}s`;
  }
  
  if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}m ${remainingSeconds}s`;
  }
  
  if (seconds < 86400) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  }
  
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  return `${days}d ${hours}h`;
}

/**
 * Format a file size in bytes to a human-readable format
 */
export function formatFileSize(bytes: number, options: FormatOptions = {}): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  if (bytes === 0) return '0 B';
  
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const base = 1024;
  const magnitude = Math.floor(Math.log(bytes) / Math.log(base));
  const scaled = bytes / Math.pow(base, magnitude);
  
  return `${formatNumber(scaled, opts)} ${units[magnitude]}`;
}

/**
 * Format a number with units
 */
export function formatWithUnit(value: number, unit: string, options: FormatOptions = {}): string {
  const formatted = formatNumber(value, options);
  return `${formatted} ${unit}`;
}

/**
 * Parse a formatted number back to a number
 */
export function parseFormattedNumber(formatted: string): number {
  // Remove common formatting characters
  const cleaned = formatted.replace(/[$,%\s]/g, '');
  
  // Handle scientific notation
  if (cleaned.includes('e') || cleaned.includes('E')) {
    return parseFloat(cleaned);
  }
  
  // Handle compact numbers (K, M, B, T)
  const compactMatch = cleaned.match(/^([\d.]+)([KMGT])$/i);
  if (compactMatch) {
    const [, number, suffix] = compactMatch;
    const multipliers = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 };
    return parseFloat(number) * multipliers[suffix.toUpperCase() as keyof typeof multipliers];
  }
  
  return parseFloat(cleaned);
}

/**
 * Validate if a string can be parsed as a valid number
 */
export function isValidNumber(value: string): boolean {
  if (value.trim() === '') return false;
  
  const parsed = parseFormattedNumber(value);
  return !isNaN(parsed) && isFinite(parsed);
}

/**
 * Get the appropriate precision for a given value
 */
export function getAppropriatePrecision(value: number): number {
  if (value === 0) return 0;
  
  const magnitude = Math.abs(value);
  
  if (magnitude >= 1000) return 0;
  if (magnitude >= 100) return 1;
  if (magnitude >= 10) return 2;
  if (magnitude >= 1) return 3;
  if (magnitude >= 0.1) return 4;
  if (magnitude >= 0.01) return 5;
  
  return 6;
}

/**
 * Format a range of numbers
 */
export function formatRange(min: number, max: number, options: FormatOptions = {}): string {
  const minFormatted = formatNumber(min, options);
  const maxFormatted = formatNumber(max, options);
  return `${minFormatted} - ${maxFormatted}`;
}

/**
 * Format a number as a fraction (for simple cases)
 */
export function formatFraction(numerator: number, denominator: number): string {
  if (denominator === 0) return '∞';
  if (numerator === 0) return '0';
  
  const gcd = getGCD(Math.abs(numerator), Math.abs(denominator));
  const simplifiedNum = numerator / gcd;
  const simplifiedDen = denominator / gcd;
  
  if (simplifiedDen === 1) return simplifiedNum.toString();
  if (simplifiedDen === -1) return (-simplifiedNum).toString();
  
  return `${simplifiedNum}/${simplifiedDen}`;
}

/**
 * Calculate the greatest common divisor
 */
function getGCD(a: number, b: number): number {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
