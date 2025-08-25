// Unit conversion system for OpenCalc Pro
// All conversions go through SI units as the base

export interface UnitConversion {
  toSI: (value: number) => number;
  fromSI: (value: number) => number;
  symbol: string;
  name: string;
}

export interface UnitCategory {
  [key: string]: UnitConversion;
}

// Length conversions (base: meters)
export const LENGTH_UNITS: UnitCategory = {
  // SI units
  m: { toSI: (v) => v, fromSI: (v) => v, symbol: "m", name: "Meters" },
  km: { toSI: (v) => v * 1000, fromSI: (v) => v / 1000, symbol: "km", name: "Kilometers" },
  cm: { toSI: (v) => v / 100, fromSI: (v) => v * 100, symbol: "cm", name: "Centimeters" },
  mm: { toSI: (v) => v / 1000, fromSI: (v) => v * 1000, symbol: "mm", name: "Millimeters" },
  
  // Imperial units
  ft: { toSI: (v) => v * 0.3048, fromSI: (v) => v / 0.3048, symbol: "ft", name: "Feet" },
  in: { toSI: (v) => v * 0.0254, fromSI: (v) => v / 0.0254, symbol: "in", name: "Inches" },
  yd: { toSI: (v) => v * 0.9144, fromSI: (v) => v / 0.9144, symbol: "yd", name: "Yards" },
  mi: { toSI: (v) => v * 1609.344, fromSI: (v) => v / 1609.344, symbol: "mi", name: "Miles" },
};

// Weight/Mass conversions (base: kilograms)
export const MASS_UNITS: UnitCategory = {
  // SI units
  kg: { toSI: (v) => v, fromSI: (v) => v, symbol: "kg", name: "Kilograms" },
  g: { toSI: (v) => v / 1000, fromSI: (v) => v * 1000, symbol: "g", name: "Grams" },
  
  // Imperial units
  lb: { toSI: (v) => v * 0.45359237, fromSI: (v) => v / 0.45359237, symbol: "lb", name: "Pounds" },
  oz: { toSI: (v) => v * 0.028349523125, fromSI: (v) => v / 0.028349523125, symbol: "oz", name: "Ounces" },
};

// Volume conversions (base: cubic meters)
export const VOLUME_UNITS: UnitCategory = {
  // SI units
  "m³": { toSI: (v) => v, fromSI: (v) => v, symbol: "m³", name: "Cubic Meters" },
  "cm³": { toSI: (v) => v / 1000000, fromSI: (v) => v * 1000000, symbol: "cm³", name: "Cubic Centimeters" },
  L: { toSI: (v) => v / 1000, fromSI: (v) => v * 1000, symbol: "L", name: "Liters" },
  mL: { toSI: (v) => v / 1000000, fromSI: (v) => v * 1000000, symbol: "mL", name: "Milliliters" },
  
  // Imperial units
  "ft³": { toSI: (v) => v * 0.028316846592, fromSI: (v) => v / 0.028316846592, symbol: "ft³", name: "Cubic Feet" },
  "in³": { toSI: (v) => v * 0.000016387064, fromSI: (v) => v / 0.000016387064, symbol: "in³", name: "Cubic Inches" },
  gal: { toSI: (v) => v * 0.003785411784, fromSI: (v) => v / 0.003785411784, symbol: "gal", name: "Gallons" },
  "yd³": { toSI: (v) => v * 0.764554857984, fromSI: (v) => v / 0.764554857984, symbol: "yd³", name: "Cubic Yards" },
};

// Area conversions (base: square meters)
export const AREA_UNITS: UnitCategory = {
  // SI units
  "m²": { toSI: (v) => v, fromSI: (v) => v, symbol: "m²", name: "Square Meters" },
  "cm²": { toSI: (v) => v / 10000, fromSI: (v) => v * 10000, symbol: "cm²", name: "Square Centimeters" },
  "km²": { toSI: (v) => v * 1000000, fromSI: (v) => v / 1000000, symbol: "km²", name: "Square Kilometers" },
  
  // Imperial units
  "ft²": { toSI: (v) => v * 0.09290304, fromSI: (v) => v / 0.09290304, symbol: "ft²", name: "Square Feet" },
  "in²": { toSI: (v) => v * 0.00064516, fromSI: (v) => v / 0.00064516, symbol: "in²", name: "Square Inches" },
  "yd²": { toSI: (v) => v * 0.83612736, fromSI: (v) => v / 0.83612736, symbol: "yd²", name: "Square Yards" },
  ac: { toSI: (v) => v * 4046.8564224, fromSI: (v) => v / 4046.8564224, symbol: "ac", name: "Acres" },
};

// Speed conversions (base: meters per second)
export const SPEED_UNITS: UnitCategory = {
  // SI units
  "m/s": { toSI: (v) => v, fromSI: (v) => v, symbol: "m/s", name: "Meters per Second" },
  "km/h": { toSI: (v) => v / 3.6, fromSI: (v) => v * 3.6, symbol: "km/h", name: "Kilometers per Hour" },
  
  // Imperial units
  mph: { toSI: (v) => v * 0.44704, fromSI: (v) => v / 0.44704, symbol: "mph", name: "Miles per Hour" },
  "ft/s": { toSI: (v) => v * 0.3048, fromSI: (v) => v / 0.3048, symbol: "ft/s", name: "Feet per Second" },
  knots: { toSI: (v) => v * 0.514444444444, fromSI: (v) => v / 0.514444444444, symbol: "knots", name: "Knots" },
};

// Temperature conversions (special case - not linear)
export const TEMPERATURE_UNITS: UnitCategory = {
  K: { 
    toSI: (v) => v, 
    fromSI: (v) => v, 
    symbol: "K", 
    name: "Kelvin" 
  },
  "°C": { 
    toSI: (v) => v + 273.15, 
    fromSI: (v) => v - 273.15, 
    symbol: "°C", 
    name: "Celsius" 
  },
  "°F": { 
    toSI: (v) => (v - 32) * 5/9 + 273.15, 
    fromSI: (v) => (v - 273.15) * 9/5 + 32, 
    symbol: "°F", 
    name: "Fahrenheit" 
  },
};

// Pressure conversions (base: pascals)
export const PRESSURE_UNITS: UnitCategory = {
  Pa: { toSI: (v) => v, fromSI: (v) => v, symbol: "Pa", name: "Pascals" },
  kPa: { toSI: (v) => v * 1000, fromSI: (v) => v / 1000, symbol: "kPa", name: "Kilopascals" },
  bar: { toSI: (v) => v * 100000, fromSI: (v) => v / 100000, symbol: "bar", name: "Bar" },
  psi: { toSI: (v) => v * 6894.757293168, fromSI: (v) => v / 6894.757293168, symbol: "psi", name: "PSI" },
  atm: { toSI: (v) => v * 101325, fromSI: (v) => v / 101325, symbol: "atm", name: "Atmospheres" },
};

// Data storage units (base: bytes)
export const DATA_UNITS: UnitCategory = {
  // SI units (decimal)
  B: { toSI: (v) => v, fromSI: (v) => v, symbol: "B", name: "Bytes" },
  KB: { toSI: (v) => v * 1000, fromSI: (v) => v / 1000, symbol: "KB", name: "Kilobytes" },
  MB: { toSI: (v) => v * 1000000, fromSI: (v) => v / 1000000, symbol: "MB", name: "Megabytes" },
  GB: { toSI: (v) => v * 1000000000, fromSI: (v) => v / 1000000000, symbol: "GB", name: "Gigabytes" },
  TB: { toSI: (v) => v * 1000000000000, fromSI: (v) => v / 1000000000000, symbol: "TB", name: "Terabytes" },
  
  // IEC units (binary)
  KiB: { toSI: (v) => v * 1024, fromSI: (v) => v / 1024, symbol: "KiB", name: "Kibibytes" },
  MiB: { toSI: (v) => v * 1048576, fromSI: (v) => v / 1048576, symbol: "MiB", name: "Mebibytes" },
  GiB: { toSI: (v) => v * 1073741824, fromSI: (v) => v / 1073741824, symbol: "GiB", name: "Gibibytes" },
  TiB: { toSI: (v) => v * 1099511627776, fromSI: (v) => v / 1099511627776, symbol: "TiB", name: "Tebibytes" },
};

// Time conversions (base: seconds)
export const TIME_UNITS: UnitCategory = {
  s: { toSI: (v) => v, fromSI: (v) => v, symbol: "s", name: "Seconds" },
  min: { toSI: (v) => v * 60, fromSI: (v) => v / 60, symbol: "min", name: "Minutes" },
  h: { toSI: (v) => v * 3600, fromSI: (v) => v / 3600, symbol: "h", name: "Hours" },
  d: { toSI: (v) => v * 86400, fromSI: (v) => v / 86400, symbol: "d", name: "Days" },
  wk: { toSI: (v) => v * 604800, fromSI: (v) => v / 604800, symbol: "wk", name: "Weeks" },
  mo: { toSI: (v) => v * 2592000, fromSI: (v) => v / 2592000, symbol: "mo", name: "Months" }, // 30 days
  yr: { toSI: (v) => v * 31536000, fromSI: (v) => v / 31536000, symbol: "yr", name: "Years" }, // 365 days
};

// Angle conversions (base: radians)
export const ANGLE_UNITS: UnitCategory = {
  rad: { toSI: (v) => v, fromSI: (v) => v, symbol: "rad", name: "Radians" },
  deg: { toSI: (v) => v * Math.PI / 180, fromSI: (v) => v * 180 / Math.PI, symbol: "°", name: "Degrees" },
  grad: { toSI: (v) => v * Math.PI / 200, fromSI: (v) => v * 200 / Math.PI, symbol: "grad", name: "Gradians" },
};

// Currency (manual conversion - no live rates)
export const CURRENCY_UNITS: UnitCategory = {
  USD: { toSI: (v) => v, fromSI: (v) => v, symbol: "$", name: "US Dollar" },
  EUR: { toSI: (v) => v, fromSI: (v) => v, symbol: "€", name: "Euro" },
  GBP: { toSI: (v) => v, fromSI: (v) => v, symbol: "£", name: "British Pound" },
  JPY: { toSI: (v) => v, fromSI: (v) => v, symbol: "¥", name: "Japanese Yen" },
  CAD: { toSI: (v) => v, fromSI: (v) => v, symbol: "C$", name: "Canadian Dollar" },
  AUD: { toSI: (v) => v, fromSI: (v) => v, symbol: "A$", name: "Australian Dollar" },
};

// Utility functions
export function convertUnit(value: number, fromUnit: string, toUnit: string, category: UnitCategory): number {
  if (fromUnit === toUnit) return value;
  
  const fromConversion = category[fromUnit];
  const toConversion = category[toUnit];
  
  if (!fromConversion || !toConversion) {
    throw new Error(`Unknown unit: ${fromUnit} or ${toUnit}`);
  }
  
  const siValue = fromConversion.toSI(value);
  return toConversion.fromSI(siValue);
}

export function getUnitSymbol(unit: string, category: UnitCategory): string {
  return category[unit]?.symbol || unit;
}

export function getUnitName(unit: string, category: UnitCategory): string {
  return category[unit]?.name || unit;
}

export function getAvailableUnits(category: UnitCategory): Array<{value: string; label: string}> {
  return Object.entries(category).map(([key, conversion]) => ({
    value: key,
    label: `${conversion.name} (${conversion.symbol})`
  }));
}

// Special conversion for temperature (non-linear)
export function convertTemperature(value: number, fromUnit: string, toUnit: string): number {
  if (fromUnit === toUnit) return value;
  
  const fromConversion = TEMPERATURE_UNITS[fromUnit];
  const toConversion = TEMPERATURE_UNITS[toUnit];
  
  if (!fromConversion || !toConversion) {
    throw new Error(`Unknown temperature unit: ${fromUnit} or ${toUnit}`);
  }
  
  const kelvinValue = fromConversion.toSI(value);
  return toConversion.fromSI(kelvinValue);
}

// Data unit conversion with SI/IEC distinction
export function convertDataUnit(value: number, fromUnit: string, toUnit: string): {result: number; conversionType: "SI" | "IEC"} {
  if (fromUnit === toUnit) return { result: value, conversionType: "SI" };
  
  // Check if using IEC units (binary)
  const isIEC = fromUnit.includes('i') || toUnit.includes('i');
  
  if (isIEC) {
    // Use IEC conversion (binary)
    const result = convertUnit(value, fromUnit, toUnit, DATA_UNITS);
    return { result, conversionType: "IEC" };
  } else {
    // Use SI conversion (decimal)
    const result = convertUnit(value, fromUnit, toUnit, DATA_UNITS);
    return { result, conversionType: "SI" };
  }
}
