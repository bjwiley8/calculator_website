import { PaintInput, PaintOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Calculate paint needed for a room
 * Accounts for doors and windows
 */
export function computePaint(input: PaintInput): PaintOutput {
  const { length, width, height, doors, windows, coats, coverage, unitSystem } = input;
  
  // Validate inputs
  if (length <= 0) throw new Error('Length must be positive');
  if (width <= 0) throw new Error('Width must be positive');
  if (height <= 0) throw new Error('Height must be positive');
  if (doors < 0) throw new Error('Number of doors cannot be negative');
  if (windows < 0) throw new Error('Number of windows cannot be negative');
  if (coats <= 0) throw new Error('Number of coats must be positive');
  if (coverage <= 0) throw new Error('Coverage must be positive');
  
  // Convert to metric for calculations
  let lengthM: number;
  let widthM: number;
  let heightM: number;
  let coverageM2: number;
  
  if (unitSystem === 'imperial') {
    // Convert feet to meters
    lengthM = length * 0.3048;
    widthM = width * 0.3048;
    heightM = height * 0.3048;
    coverageM2 = coverage * 0.09290304; // ft² to m²
  } else {
    // Already in metric
    lengthM = length;
    widthM = width;
    heightM = height;
    coverageM2 = coverage;
  }
  
  // Calculate total wall area
  const perimeter = 2 * (lengthM + widthM);
  const wallArea = perimeter * heightM;
  
  // Calculate area of doors and windows
  const doorArea = doors * 20; // 20 ft² per door
  const windowArea = windows * 15; // 15 ft² per window
  
  // Convert door and window areas to metric if needed
  let doorAreaM2: number;
  let windowAreaM2: number;
  
  if (unitSystem === 'imperial') {
    doorAreaM2 = doorArea * 0.09290304; // ft² to m²
    windowAreaM2 = windowArea * 0.09290304; // ft² to m²
  } else {
    doorAreaM2 = doorArea;
    windowAreaM2 = windowArea;
  }
  
  // Calculate net area to paint
  const netArea = wallArea - doorAreaM2 - windowAreaM2;
  
  // Calculate paint needed
  const paintNeeded = (netArea * coats) / coverageM2;
  
  // Convert paint amount to appropriate unit
  let paintAmount: number;
  let paintUnit: string;
  
  if (unitSystem === 'imperial') {
    // Convert to gallons
    paintAmount = paintNeeded * 0.264172; // L to gal
    paintUnit = 'gal';
  } else {
    // Keep in liters
    paintAmount = paintNeeded;
    paintUnit = 'L';
  }
  
  return {
    wallArea: wallArea,
    netArea: netArea,
    paintNeeded: paintAmount,
    paintUnit: paintUnit
  };
}

/**
 * Calculate paint needed for a single wall
 */
export function calculateSingleWallPaint(
  width: number, 
  height: number, 
  coats: number, 
  coverage: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  // Validate inputs
  if (width <= 0) throw new Error('Width must be positive');
  if (height <= 0) throw new Error('Height must be positive');
  if (coats <= 0) throw new Error('Number of coats must be positive');
  if (coverage <= 0) throw new Error('Coverage must be positive');
  
  // Convert to metric for calculations
  let widthM: number;
  let heightM: number;
  let coverageM2: number;
  
  if (unitSystem === 'imperial') {
    widthM = width * 0.3048; // feet to meters
    heightM = height * 0.3048; // feet to meters
    coverageM2 = coverage * 0.09290304; // ft² to m²
  } else {
    widthM = width;
    heightM = height;
    coverageM2 = coverage;
  }
  
  // Calculate wall area
  const wallArea = widthM * heightM;
  
  // Calculate paint needed
  const paintNeededL = (wallArea * coats) / coverageM2;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return paintNeededL * 0.264172; // L to gal
  } else {
    return paintNeededL;
  }
}

/**
 * Calculate paint needed for ceiling
 */
export function calculateCeilingPaint(
  length: number, 
  width: number, 
  coats: number, 
  coverage: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  // Validate inputs
  if (length <= 0) throw new Error('Length must be positive');
  if (width <= 0) throw new Error('Width must be positive');
  if (coats <= 0) throw new Error('Number of coats must be positive');
  if (coverage <= 0) throw new Error('Coverage must be positive');
  
  // Convert to metric for calculations
  let lengthM: number;
  let widthM: number;
  let coverageM2: number;
  
  if (unitSystem === 'imperial') {
    lengthM = length * 0.3048; // feet to meters
    widthM = width * 0.3048; // feet to meters
    coverageM2 = coverage * 0.09290304; // ft² to m²
  } else {
    lengthM = length;
    widthM = width;
    coverageM2 = coverage;
  }
  
  // Calculate ceiling area
  const ceilingArea = lengthM * widthM;
  
  // Calculate paint needed
  const paintNeededL = (ceilingArea * coats) / coverageM2;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return paintNeededL * 0.264172; // L to gal
  } else {
    return paintNeededL;
  }
}

/**
 * Calculate paint needed for trim and molding
 */
export function calculateTrimPaint(
  trimLength: number, 
  trimWidth: number, 
  coats: number, 
  coverage: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  // Validate inputs
  if (trimLength <= 0) throw new Error('Trim length must be positive');
  if (trimWidth <= 0) throw new Error('Trim width must be positive');
  if (coats <= 0) throw new Error('Number of coats must be positive');
  if (coverage <= 0) throw new Error('Coverage must be positive');
  
  // Convert to metric for calculations
  let trimLengthM: number;
  let trimWidthM: number;
  let coverageM2: number;
  
  if (unitSystem === 'imperial') {
    trimLengthM = trimLength * 0.3048; // feet to meters
    trimWidthM = trimWidth * 0.0254; // inches to meters
    coverageM2 = coverage * 0.09290304; // ft² to m²
  } else {
    trimLengthM = trimLength;
    trimWidthM = trimWidth;
    coverageM2 = coverage;
  }
  
  // Calculate trim area (perimeter * width)
  const trimArea = trimLengthM * trimWidthM;
  
  // Calculate paint needed
  const paintNeededL = (trimArea * coats) / coverageM2;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return paintNeededL * 0.264172; // L to gal
  } else {
    return paintNeededL;
  }
}

/**
 * Calculate paint cost
 */
export function calculatePaintCost(
  paintNeeded: number, 
  paintUnit: string, 
  costPerUnit: number
): {
  totalCost: number;
  costPerGallon: number;
  costPerLiter: number;
} {
  // Convert paint amount to gallons for cost calculation
  let paintGallons: number;
  
  if (paintUnit === 'gal') {
    paintGallons = paintNeeded;
  } else if (paintUnit === 'L') {
    paintGallons = paintNeeded * 0.264172; // L to gal
  } else {
    throw new Error(`Unknown paint unit: ${paintUnit}`);
  }
  
  // Calculate costs
  const totalCost = paintGallons * costPerUnit;
  const costPerGallon = costPerUnit;
  const costPerLiter = costPerUnit / 0.264172; // gal to L
  
  return {
    totalCost,
    costPerGallon,
    costPerLiter
  };
}

/**
 * Calculate paint coverage for different surfaces
 */
export function getPaintCoverage(
  surfaceType: 'smooth' | 'textured' | 'porous' | 'metal' | 'wood'
): {
  coverage: number;
  unit: string;
  description: string;
} {
  const coverages = {
    smooth: { coverage: 400, unit: 'ft²/gal', description: 'Smooth drywall or plaster' },
    textured: { coverage: 300, unit: 'ft²/gal', description: 'Textured walls or ceilings' },
    porous: { coverage: 250, unit: 'ft²/gal', description: 'Porous surfaces like brick or concrete' },
    metal: { coverage: 350, unit: 'ft²/gal', description: 'Metal surfaces' },
    wood: { coverage: 300, unit: 'ft²/gal', description: 'Wood surfaces' }
  };
  
  return coverages[surfaceType];
}

/**
 * Calculate paint drying time
 */
export function calculateDryingTime(
  paintType: 'latex' | 'oil' | 'primer' | 'enamel',
  temperature: number = 20, // Celsius
  humidity: number = 50 // percentage
): {
  touchDry: number;
  recoatTime: number;
  fullCure: number;
  unit: string;
} {
  // Base drying times in hours
  let baseTouchDry: number;
  let baseRecoat: number;
  let baseCure: number;
  
  switch (paintType) {
    case 'latex':
      baseTouchDry = 1;
      baseRecoat = 4;
      baseCure = 24;
      break;
    case 'oil':
      baseTouchDry = 6;
      baseRecoat = 24;
      baseCure = 72;
      break;
    case 'primer':
      baseTouchDry = 0.5;
      baseRecoat = 2;
      baseCure = 12;
      break;
    case 'enamel':
      baseTouchDry = 2;
      baseRecoat = 8;
      baseCure = 48;
      break;
    default:
      throw new Error(`Unknown paint type: ${paintType}`);
  }
  
  // Adjust for temperature
  if (temperature < 10) {
    baseTouchDry *= 2;
    baseRecoat *= 2;
    baseCure *= 1.5;
  } else if (temperature > 30) {
    baseTouchDry *= 0.7;
    baseRecoat *= 0.7;
    baseCure *= 0.8;
  }
  
  // Adjust for humidity
  if (humidity > 70) {
    baseTouchDry *= 1.3;
    baseRecoat *= 1.3;
    baseCure *= 1.2;
  }
  
  return {
    touchDry: Math.round(baseTouchDry * 10) / 10,
    recoatTime: Math.round(baseRecoat * 10) / 10,
    fullCure: Math.round(baseCure * 10) / 10,
    unit: 'hours'
  };
}

/**
 * Calculate paint waste factor
 */
export function calculatePaintWaste(
  totalArea: number, 
  wasteFactor: number = 0.1 // 10% waste
): {
  wasteArea: number;
  totalWithWaste: number;
  wastePercentage: number;
} {
  const wasteArea = totalArea * wasteFactor;
  const totalWithWaste = totalArea + wasteArea;
  
  return {
    wasteArea,
    totalWithWaste,
    wastePercentage: wasteFactor * 100
  };
}

/**
 * Calculate paint needed for different room shapes
 */
export function calculateRoomPaint(
  roomType: 'rectangular' | 'l-shaped' | 'u-shaped' | 'circular',
  dimensions: number[], 
  height: number, 
  coats: number, 
  coverage: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  let perimeter: number;
  
  switch (roomType) {
    case 'rectangular':
      if (dimensions.length !== 2) throw new Error('Rectangular room needs 2 dimensions');
      perimeter = 2 * (dimensions[0] + dimensions[1]);
      break;
    case 'l-shaped':
      if (dimensions.length !== 4) throw new Error('L-shaped room needs 4 dimensions');
      perimeter = dimensions[0] + dimensions[1] + dimensions[2] + dimensions[3];
      break;
    case 'u-shaped':
      if (dimensions.length !== 6) throw new Error('U-shaped room needs 6 dimensions');
      perimeter = dimensions.reduce((sum, dim) => sum + dim, 0);
      break;
    case 'circular':
      if (dimensions.length !== 1) throw new Error('Circular room needs 1 dimension (radius)');
      perimeter = 2 * Math.PI * dimensions[0];
      break;
    default:
      throw new Error(`Unknown room type: ${roomType}`);
  }
  
  // Convert to metric if needed
  let perimeterM: number;
  let heightM: number;
  let coverageM2: number;
  
  if (unitSystem === 'imperial') {
    perimeterM = perimeter * 0.3048; // feet to meters
    heightM = height * 0.3048; // feet to meters
    coverageM2 = coverage * 0.09290304; // ft² to m²
  } else {
    perimeterM = perimeter;
    heightM = height;
    coverageM2 = coverage;
  }
  
  // Calculate wall area
  const wallArea = perimeterM * heightM;
  
  // Calculate paint needed
  const paintNeededL = (wallArea * coats) / coverageM2;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return paintNeededL * 0.264172; // L to gal
  } else {
    return paintNeededL;
  }
}

/**
 * Format paint results for display
 */
export function formatPaintResults(output: PaintOutput): {
  wallAreaFormatted: string;
  netAreaFormatted: string;
  paintNeededFormatted: string;
} {
  return {
    wallAreaFormatted: `${formatNumber(output.wallArea, { precision: 1 })} m²`,
    netAreaFormatted: `${formatNumber(output.netArea, { precision: 1 })} m²`,
    paintNeededFormatted: `${formatNumber(output.paintNeeded, { precision: 2 })} ${output.paintUnit}`
  };
}
