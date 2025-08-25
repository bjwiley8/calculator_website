import { TemperatureInput, TemperatureOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Convert temperature between different units
 * Supports Celsius (°C), Fahrenheit (°F), and Kelvin (K)
 */
export function computeTemperature(input: TemperatureInput): TemperatureOutput {
  const { temperature, fromUnit, toUnit } = input;
  
  // Validate input
  if (!isFinite(temperature)) {
    throw new Error('Temperature must be a finite number');
  }
  
  // If same unit, return as is
  if (fromUnit === toUnit) {
    return {
      result: temperature,
      formula: `${temperature} ${fromUnit} = ${temperature} ${toUnit}`
    };
  }
  
  // Convert to Kelvin first (base unit)
  let kelvin: number;
  let formula: string;
  
  switch (fromUnit) {
    case 'celsius':
      kelvin = temperature + 273.15;
      formula = `${temperature}°C + 273.15 = ${kelvin}K`;
      break;
    case 'fahrenheit':
      kelvin = (temperature - 32) * 5/9 + 273.15;
      formula = `(${temperature}°F - 32) × 5/9 + 273.15 = ${kelvin}K`;
      break;
    case 'kelvin':
      kelvin = temperature;
      formula = `${temperature}K`;
      break;
    default:
      throw new Error(`Unknown temperature unit: ${fromUnit}`);
  }
  
  // Convert from Kelvin to target unit
  let result: number;
  
  switch (toUnit) {
    case 'celsius':
      result = kelvin - 273.15;
      formula += ` → ${result}°C`;
      break;
    case 'fahrenheit':
      result = (kelvin - 273.15) * 9/5 + 32;
      formula += ` → ${result}°F`;
      break;
    case 'kelvin':
      result = kelvin;
      break;
    default:
      throw new Error(`Unknown temperature unit: ${toUnit}`);
  }
  
  return {
    result,
    formula
  };
}

/**
 * Convert Celsius to Fahrenheit
 */
export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9/5) + 32;
}

/**
 * Convert Fahrenheit to Celsius
 */
export function fahrenheitToCelsius(fahrenheit: number): number {
  return (fahrenheit - 32) * 5/9;
}

/**
 * Convert Celsius to Kelvin
 */
export function celsiusToKelvin(celsius: number): number {
  return celsius + 273.15;
}

/**
 * Convert Kelvin to Celsius
 */
export function kelvinToCelsius(kelvin: number): number {
  return kelvin - 273.15;
}

/**
 * Convert Fahrenheit to Kelvin
 */
export function fahrenheitToKelvin(fahrenheit: number): number {
  return (fahrenheit - 32) * 5/9 + 273.15;
}

/**
 * Convert Kelvin to Fahrenheit
 */
export function kelvinToFahrenheit(kelvin: number): number {
  return (kelvin - 273.15) * 9/5 + 32;
}

/**
 * Check if temperature is absolute zero
 */
export function isAbsoluteZero(temperature: number, unit: 'celsius' | 'fahrenheit' | 'kelvin'): boolean {
  const kelvin = convertToKelvin(temperature, unit);
  return Math.abs(kelvin) < 1e-10;
}

/**
 * Check if temperature is below absolute zero (invalid)
 */
export function isBelowAbsoluteZero(temperature: number, unit: 'celsius' | 'fahrenheit' | 'kelvin'): boolean {
  const kelvin = convertToKelvin(temperature, unit);
  return kelvin < 0;
}

/**
 * Convert any temperature to Kelvin
 */
function convertToKelvin(temperature: number, unit: 'celsius' | 'fahrenheit' | 'kelvin'): number {
  switch (unit) {
    case 'celsius':
      return temperature + 273.15;
    case 'fahrenheit':
      return (temperature - 32) * 5/9 + 273.15;
    case 'kelvin':
      return temperature;
    default:
      throw new Error(`Unknown temperature unit: ${unit}`);
  }
}

/**
 * Get temperature unit symbols
 */
export function getTemperatureUnitSymbol(unit: 'celsius' | 'fahrenheit' | 'kelvin'): string {
  const symbols = {
    celsius: '°C',
    fahrenheit: '°F',
    kelvin: 'K'
  };
  return symbols[unit];
}

/**
 * Get temperature unit names
 */
export function getTemperatureUnitName(unit: 'celsius' | 'fahrenheit' | 'kelvin'): string {
  const names = {
    celsius: 'Celsius',
    fahrenheit: 'Fahrenheit',
    kelvin: 'Kelvin'
  };
  return names[unit];
}

/**
 * Calculate temperature difference
 */
export function calculateTemperatureDifference(
  temp1: number, 
  unit1: 'celsius' | 'fahrenheit' | 'kelvin',
  temp2: number, 
  unit2: 'celsius' | 'fahrenheit' | 'kelvin',
  resultUnit: 'celsius' | 'fahrenheit' | 'kelvin'
): number {
  // Convert both temperatures to Kelvin
  const kelvin1 = convertToKelvin(temp1, unit1);
  const kelvin2 = convertToKelvin(temp2, unit2);
  
  // Calculate difference in Kelvin
  const diffKelvin = Math.abs(kelvin1 - kelvin2);
  
  // Convert to result unit
  switch (resultUnit) {
    case 'celsius':
      return kelvinToCelsius(diffKelvin);
    case 'fahrenheit':
      return kelvinToFahrenheit(diffKelvin);
    case 'kelvin':
      return diffKelvin;
    default:
      throw new Error(`Unknown temperature unit: ${resultUnit}`);
  }
}

/**
 * Calculate average temperature
 */
export function calculateAverageTemperature(
  temperatures: number[], 
  unit: 'celsius' | 'fahrenheit' | 'kelvin'
): number {
  if (temperatures.length === 0) {
    throw new Error('At least one temperature is required');
  }
  
  // Convert all temperatures to Kelvin
  const kelvinTemps = temperatures.map(temp => convertToKelvin(temp, unit));
  
  // Calculate average in Kelvin
  const avgKelvin = kelvinTemps.reduce((sum, temp) => sum + temp, 0) / kelvinTemps.length;
  
  // Convert back to original unit
  switch (unit) {
    case 'celsius':
      return kelvinToCelsius(avgKelvin);
    case 'fahrenheit':
      return kelvinToFahrenheit(avgKelvin);
    case 'kelvin':
      return avgKelvin;
    default:
      throw new Error(`Unknown temperature unit: ${unit}`);
  }
}

/**
 * Get temperature ranges for different contexts
 */
export function getTemperatureRanges(): {
  absoluteZero: { celsius: number; fahrenheit: number; kelvin: number };
  waterFreezing: { celsius: number; fahrenheit: number; kelvin: number };
  waterBoiling: { celsius: number; fahrenheit: number; kelvin: number };
  humanBody: { celsius: number; fahrenheit: number; kelvin: number };
  roomTemperature: { celsius: number; fahrenheit: number; kelvin: number };
} {
  return {
    absoluteZero: {
      celsius: -273.15,
      fahrenheit: -459.67,
      kelvin: 0
    },
    waterFreezing: {
      celsius: 0,
      fahrenheit: 32,
      kelvin: 273.15
    },
    waterBoiling: {
      celsius: 100,
      fahrenheit: 212,
      kelvin: 373.15
    },
    humanBody: {
      celsius: 37,
      fahrenheit: 98.6,
      kelvin: 310.15
    },
    roomTemperature: {
      celsius: 20,
      fahrenheit: 68,
      kelvin: 293.15
    }
  };
}

/**
 * Check if temperature is in a specific range
 */
export function isTemperatureInRange(
  temperature: number, 
  unit: 'celsius' | 'fahrenheit' | 'kelvin',
  min: number, 
  max: number, 
  rangeUnit: 'celsius' | 'fahrenheit' | 'kelvin'
): boolean {
  const tempKelvin = convertToKelvin(temperature, unit);
  const minKelvin = convertToKelvin(min, rangeUnit);
  const maxKelvin = convertToKelvin(max, rangeUnit);
  
  return tempKelvin >= minKelvin && tempKelvin <= maxKelvin;
}

/**
 * Convert temperature with precision
 */
export function convertTemperatureWithPrecision(
  temperature: number, 
  fromUnit: 'celsius' | 'fahrenheit' | 'kelvin',
  toUnit: 'celsius' | 'fahrenheit' | 'kelvin',
  precision: number = 2
): number {
  const result = computeTemperature({ temperature, fromUnit, toUnit });
  return Math.round(result.result * Math.pow(10, precision)) / Math.pow(10, precision);
}

/**
 * Format temperature for display
 */
export function formatTemperature(
  temperature: number, 
  unit: 'celsius' | 'fahrenheit' | 'kelvin',
  precision: number = 1
): string {
  const symbol = getTemperatureUnitSymbol(unit);
  return `${formatNumber(temperature, { precision })}${symbol}`;
}

/**
 * Get temperature conversion formulas
 */
export function getTemperatureFormulas(): {
  celsiusToFahrenheit: string;
  fahrenheitToCelsius: string;
  celsiusToKelvin: string;
  kelvinToCelsius: string;
  fahrenheitToKelvin: string;
  kelvinToFahrenheit: string;
} {
  return {
    celsiusToFahrenheit: '°F = (°C × 9/5) + 32',
    fahrenheitToCelsius: '°C = (°F - 32) × 5/9',
    celsiusToKelvin: 'K = °C + 273.15',
    kelvinToCelsius: '°C = K - 273.15',
    fahrenheitToKelvin: 'K = (°F - 32) × 5/9 + 273.15',
    kelvinToFahrenheit: '°F = (K - 273.15) × 9/5 + 32'
  };
}

/**
 * Format temperature conversion results for display
 */
export function formatTemperatureResults(output: TemperatureOutput): {
  resultFormatted: string;
  formulaFormatted: string;
} {
  return {
    resultFormatted: formatNumber(output.result, { precision: 2 }),
    formulaFormatted: output.formula
  };
}
