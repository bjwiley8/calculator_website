import { DataUnitsInput, DataUnitsOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Convert data storage units between SI (decimal) and IEC (binary) systems
 * SI units: B, KB, MB, GB, TB (1000-based)
 * IEC units: B, KiB, MiB, GiB, TiB (1024-based)
 */
export function computeDataUnits(input: DataUnitsInput): DataUnitsOutput {
  const { value, fromUnit, toUnit } = input;
  
  // Validate input
  if (value < 0) {
    throw new Error('Value must be non-negative');
  }
  
  // If same unit, return as is
  if (fromUnit === toUnit) {
    return {
      result: value,
      conversionType: isIECUnit(fromUnit) ? 'IEC' : 'SI'
    };
  }
  
  // Convert to bytes first
  const bytes = convertToBytes(value, fromUnit);
  
  // Convert from bytes to target unit
  const result = convertFromBytes(bytes, toUnit);
  
  // Determine conversion type
  const conversionType = isIECUnit(fromUnit) || isIECUnit(toUnit) ? 'IEC' : 'SI';
  
  return {
    result,
    conversionType
  };
}

/**
 * Check if a unit is IEC (binary)
 */
function isIECUnit(unit: string): boolean {
  return unit.includes('i') || unit === 'B'; // B is common to both
}

/**
 * Convert any data unit to bytes
 */
function convertToBytes(value: number, unit: string): number {
  const unitMap: { [key: string]: number } = {
    // SI units (decimal)
    'B': 1,
    'KB': 1000,
    'MB': 1000000,
    'GB': 1000000000,
    'TB': 1000000000000,
    'PB': 1000000000000000,
    
    // IEC units (binary)
    'KiB': 1024,
    'MiB': 1048576,
    'GiB': 1073741824,
    'TiB': 1099511627776,
    'PiB': 1125899906842624
  };
  
  const multiplier = unitMap[unit];
  if (!multiplier) {
    throw new Error(`Unknown data unit: ${unit}`);
  }
  
  return value * multiplier;
}

/**
 * Convert bytes to any data unit
 */
function convertFromBytes(bytes: number, unit: string): number {
  const unitMap: { [key: string]: number } = {
    // SI units (decimal)
    'B': 1,
    'KB': 1000,
    'MB': 1000000,
    'GB': 1000000000,
    'TB': 1000000000000,
    'PB': 1000000000000000,
    
    // IEC units (binary)
    'KiB': 1024,
    'MiB': 1048576,
    'GiB': 1073741824,
    'TiB': 1099511627776,
    'PiB': 1125899906842624
  };
  
  const divisor = unitMap[unit];
  if (!divisor) {
    throw new Error(`Unknown data unit: ${unit}`);
  }
  
  return bytes / divisor;
}

/**
 * Convert SI units (decimal)
 */
export function convertSIUnits(value: number, fromUnit: string, toUnit: string): number {
  const siUnits = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  
  if (!siUnits.includes(fromUnit) || !siUnits.includes(toUnit)) {
    throw new Error('Both units must be SI units');
  }
  
  return convertDataUnits({ value, fromUnit, toUnit }).result;
}

/**
 * Convert IEC units (binary)
 */
export function convertIECUnits(value: number, fromUnit: string, toUnit: string): number {
  const iecUnits = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'];
  
  if (!iecUnits.includes(fromUnit) || !iecUnits.includes(toUnit)) {
    throw new Error('Both units must be IEC units');
  }
  
  return convertDataUnits({ value, fromUnit, toUnit }).result;
}

/**
 * Convert between SI and IEC units
 */
export function convertBetweenSystems(
  value: number, 
  fromUnit: string, 
  toUnit: string
): { result: number; conversionType: 'SI' | 'IEC' } {
  return convertDataUnits({ value, fromUnit, toUnit });
}

/**
 * Get the most appropriate unit for a given byte value
 */
export function getAppropriateUnit(bytes: number, system: 'SI' | 'IEC' = 'SI'): string {
  if (system === 'SI') {
    if (bytes < 1000) return 'B';
    if (bytes < 1000000) return 'KB';
    if (bytes < 1000000000) return 'MB';
    if (bytes < 1000000000000) return 'GB';
    if (bytes < 1000000000000000) return 'TB';
    return 'PB';
  } else {
    if (bytes < 1024) return 'B';
    if (bytes < 1048576) return 'KiB';
    if (bytes < 1073741824) return 'MiB';
    if (bytes < 1099511627776) return 'GiB';
    if (bytes < 1125899906842624) return 'TiB';
    return 'PiB';
  }
}

/**
 * Format bytes in the most appropriate unit
 */
export function formatBytes(bytes: number, system: 'SI' | 'IEC' = 'SI', precision: number = 2): string {
  const unit = getAppropriateUnit(bytes, system);
  const value = convertFromBytes(bytes, unit);
  return `${formatNumber(value, { precision })} ${unit}`;
}

/**
 * Calculate the difference between SI and IEC units
 */
export function calculateSystemDifference(value: number, unit: string): {
  siValue: number;
  iecValue: number;
  difference: number;
  differencePercentage: number;
} {
  // Convert to bytes first
  const bytes = convertToBytes(value, unit);
  
  // Convert to both systems
  const siUnit = getSIEquivalent(unit);
  const iecUnit = getIECEquivalent(unit);
  
  const siValue = convertFromBytes(bytes, siUnit);
  const iecValue = convertFromBytes(bytes, iecUnit);
  
  const difference = Math.abs(siValue - iecValue);
  const differencePercentage = (difference / Math.max(siValue, iecValue)) * 100;
  
  return {
    siValue,
    iecValue,
    difference,
    differencePercentage
  };
}

/**
 * Get SI equivalent of a unit
 */
function getSIEquivalent(unit: string): string {
  const equivalents: { [key: string]: string } = {
    'KiB': 'KB',
    'MiB': 'MB',
    'GiB': 'GB',
    'TiB': 'TB',
    'PiB': 'PB'
  };
  
  return equivalents[unit] || unit;
}

/**
 * Get IEC equivalent of a unit
 */
function getIECEquivalent(unit: string): string {
  const equivalents: { [key: string]: string } = {
    'KB': 'KiB',
    'MB': 'MiB',
    'GB': 'GiB',
    'TB': 'TiB',
    'PB': 'PiB'
  };
  
  return equivalents[unit] || unit;
}

/**
 * Calculate storage requirements for different scenarios
 */
export function calculateStorageRequirements(
  fileSize: number, 
  fileUnit: string, 
  count: number
): {
  totalBytes: number;
  totalFormatted: string;
  breakdown: Array<{ unit: string; value: number; formatted: string }>;
} {
  const totalBytes = convertToBytes(fileSize, fileUnit) * count;
  
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const breakdown = units.map(unit => {
    const value = convertFromBytes(totalBytes, unit);
    return {
      unit,
      value,
      formatted: `${formatNumber(value, { precision: 2 })} ${unit}`
    };
  }).filter(item => item.value >= 0.01); // Only show meaningful values
  
  return {
    totalBytes,
    totalFormatted: formatBytes(totalBytes),
    breakdown
  };
}

/**
 * Calculate transfer time
 */
export function calculateTransferTime(
  fileSize: number, 
  fileUnit: string, 
  transferRate: number, 
  rateUnit: string
): {
  timeSeconds: number;
  timeFormatted: string;
  timeBreakdown: {
    hours: number;
    minutes: number;
    seconds: number;
  };
} {
  const fileBytes = convertToBytes(fileSize, fileUnit);
  const rateBytesPerSecond = convertToBytes(transferRate, rateUnit);
  
  const timeSeconds = fileBytes / rateBytesPerSecond;
  
  const hours = Math.floor(timeSeconds / 3600);
  const minutes = Math.floor((timeSeconds % 3600) / 60);
  const seconds = Math.floor(timeSeconds % 60);
  
  let timeFormatted = '';
  if (hours > 0) timeFormatted += `${hours}h `;
  if (minutes > 0) timeFormatted += `${minutes}m `;
  timeFormatted += `${seconds}s`;
  
  return {
    timeSeconds,
    timeFormatted: timeFormatted.trim(),
    timeBreakdown: { hours, minutes, seconds }
  };
}

/**
 * Get all available data units
 */
export function getAvailableDataUnits(): {
  si: Array<{ value: string; label: string; description: string }>;
  iec: Array<{ value: string; label: string; description: string }>;
} {
  return {
    si: [
      { value: 'B', label: 'Bytes (B)', description: 'Base unit, 1 byte' },
      { value: 'KB', label: 'Kilobytes (KB)', description: '1,000 bytes' },
      { value: 'MB', label: 'Megabytes (MB)', description: '1,000,000 bytes' },
      { value: 'GB', label: 'Gigabytes (GB)', description: '1,000,000,000 bytes' },
      { value: 'TB', label: 'Terabytes (TB)', description: '1,000,000,000,000 bytes' },
      { value: 'PB', label: 'Petabytes (PB)', description: '1,000,000,000,000,000 bytes' }
    ],
    iec: [
      { value: 'B', label: 'Bytes (B)', description: 'Base unit, 1 byte' },
      { value: 'KiB', label: 'Kibibytes (KiB)', description: '1,024 bytes' },
      { value: 'MiB', label: 'Mebibytes (MiB)', description: '1,048,576 bytes' },
      { value: 'GiB', label: 'Gibibytes (GiB)', description: '1,073,741,824 bytes' },
      { value: 'TiB', label: 'Tebibytes (TiB)', description: '1,099,511,627,776 bytes' },
      { value: 'PiB', label: 'Pebibytes (PiB)', description: '1,125,899,906,842,624 bytes' }
    ]
  };
}

/**
 * Format data units conversion results for display
 */
export function formatDataUnitsResults(output: DataUnitsOutput): {
  resultFormatted: string;
  conversionTypeFormatted: string;
} {
  return {
    resultFormatted: formatNumber(output.result, { precision: 6 }),
    conversionTypeFormatted: output.conversionType
  };
}
