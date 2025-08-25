import { ConcreteInput, ConcreteOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Calculate concrete volume and weight for different shapes
 * Supports slabs, footings, and cylinders
 */
export function computeConcrete(input: ConcreteInput): ConcreteOutput {
  const { length, width, thickness, unitSystem } = input;
  
  // Validate inputs
  if (length <= 0) throw new Error('Length must be positive');
  if (width <= 0) throw new Error('Width must be positive');
  if (thickness <= 0) throw new Error('Thickness must be positive');
  
  // Convert to metric for calculations
  let lengthM: number;
  let widthM: number;
  let thicknessM: number;
  
  if (unitSystem === 'imperial') {
    // Convert feet to meters
    lengthM = length * 0.3048;
    widthM = width * 0.3048;
    thicknessM = thickness * 0.0254; // Convert inches to meters
  } else {
    // Already in metric
    lengthM = length;
    widthM = width;
    thicknessM = thickness;
  }
  
  // Calculate volume in cubic meters
  const volumeM3 = lengthM * widthM * thicknessM;
  
  // Convert volume to appropriate unit
  let volume: number;
  let volumeUnit: string;
  
  if (unitSystem === 'imperial') {
    // Convert to cubic yards
    volume = volumeM3 * 1.30795062; // m³ to yd³
    volumeUnit = 'yd³';
  } else {
    volume = volumeM3;
    volumeUnit = 'm³';
  }
  
  // Calculate weight (concrete density is approximately 2400 kg/m³)
  const concreteDensity = 2400; // kg/m³
  const weightKg = volumeM3 * concreteDensity;
  
  // Convert weight to appropriate unit
  let weight: number;
  let weightUnit: string;
  
  if (unitSystem === 'imperial') {
    // Convert to pounds
    weight = weightKg * 2.20462262;
    weightUnit = 'lb';
  } else {
    weight = weightKg;
    weightUnit = 'kg';
  }
  
  return {
    volume,
    volumeUnit,
    weight,
    weightUnit
  };
}

/**
 * Calculate concrete volume for a slab
 */
export function calculateSlabVolume(
  length: number, 
  width: number, 
  thickness: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  const result = computeConcrete({ length, width, thickness, unitSystem });
  return result.volume;
}

/**
 * Calculate concrete volume for a circular footing
 */
export function calculateCircularFootingVolume(
  diameter: number, 
  thickness: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  // Validate inputs
  if (diameter <= 0) throw new Error('Diameter must be positive');
  if (thickness <= 0) throw new Error('Thickness must be positive');
  
  // Convert to metric for calculations
  let diameterM: number;
  let thicknessM: number;
  
  if (unitSystem === 'imperial') {
    diameterM = diameter * 0.3048; // feet to meters
    thicknessM = thickness * 0.0254; // inches to meters
  } else {
    diameterM = diameter;
    thicknessM = thickness;
  }
  
  // Calculate volume: V = π × r² × h
  const radius = diameterM / 2;
  const volumeM3 = Math.PI * radius * radius * thicknessM;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return volumeM3 * 1.30795062; // m³ to yd³
  } else {
    return volumeM3;
  }
}

/**
 * Calculate concrete volume for a cylinder
 */
export function calculateCylinderVolume(
  diameter: number, 
  height: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  // Validate inputs
  if (diameter <= 0) throw new Error('Diameter must be positive');
  if (height <= 0) throw new Error('Height must be positive');
  
  // Convert to metric for calculations
  let diameterM: number;
  let heightM: number;
  
  if (unitSystem === 'imperial') {
    diameterM = diameter * 0.3048; // feet to meters
    heightM = height * 0.3048; // feet to meters
  } else {
    diameterM = diameter;
    heightM = height;
  }
  
  // Calculate volume: V = π × r² × h
  const radius = diameterM / 2;
  const volumeM3 = Math.PI * radius * radius * heightM;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return volumeM3 * 1.30795062; // m³ to yd³
  } else {
    return volumeM3;
  }
}

/**
 * Calculate concrete volume for a wall
 */
export function calculateWallVolume(
  length: number, 
  height: number, 
  thickness: number, 
  unitSystem: 'metric' | 'imperial'
): number {
  // Validate inputs
  if (length <= 0) throw new Error('Length must be positive');
  if (height <= 0) throw new Error('Height must be positive');
  if (thickness <= 0) throw new Error('Thickness must be positive');
  
  // Convert to metric for calculations
  let lengthM: number;
  let heightM: number;
  let thicknessM: number;
  
  if (unitSystem === 'imperial') {
    lengthM = length * 0.3048; // feet to meters
    heightM = height * 0.3048; // feet to meters
    thicknessM = thickness * 0.0254; // inches to meters
  } else {
    lengthM = length;
    heightM = height;
    thicknessM = thickness;
  }
  
  // Calculate volume
  const volumeM3 = lengthM * heightM * thicknessM;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return volumeM3 * 1.30795062; // m³ to yd³
  } else {
    return volumeM3;
  }
}

/**
 * Calculate concrete weight from volume
 */
export function calculateConcreteWeight(
  volume: number, 
  volumeUnit: string, 
  unitSystem: 'metric' | 'imperial'
): number {
  // Convert volume to cubic meters
  let volumeM3: number;
  
  if (volumeUnit === 'yd³') {
    volumeM3 = volume / 1.30795062; // yd³ to m³
  } else if (volumeUnit === 'm³') {
    volumeM3 = volume;
  } else if (volumeUnit === 'ft³') {
    volumeM3 = volume * 0.028316846592; // ft³ to m³
  } else {
    throw new Error(`Unknown volume unit: ${volumeUnit}`);
  }
  
  // Calculate weight in kg
  const concreteDensity = 2400; // kg/m³
  const weightKg = volumeM3 * concreteDensity;
  
  // Convert to appropriate unit
  if (unitSystem === 'imperial') {
    return weightKg * 2.20462262; // kg to lb
  } else {
    return weightKg;
  }
}

/**
 * Calculate number of concrete bags needed
 */
export function calculateConcreteBags(
  volume: number, 
  volumeUnit: string, 
  bagSize: number = 80 // lb bags
): {
  bags80lb: number;
  bags60lb: number;
  bags40lb: number;
  totalWeight: number;
} {
  // Convert volume to cubic yards
  let volumeYd3: number;
  
  if (volumeUnit === 'yd³') {
    volumeYd3 = volume;
  } else if (volumeUnit === 'm³') {
    volumeYd3 = volume * 1.30795062; // m³ to yd³
  } else if (volumeUnit === 'ft³') {
    volumeYd3 = volume / 27; // ft³ to yd³
  } else {
    throw new Error(`Unknown volume unit: ${volumeUnit}`);
  }
  
  // Calculate total weight in pounds
  const volumeM3 = volumeYd3 / 1.30795062; // yd³ to m³
  const concreteDensity = 2400; // kg/m³
  const weightKg = volumeM3 * concreteDensity;
  const totalWeight = weightKg * 2.20462262; // kg to lb
  
  // Calculate bags needed
  const bags80lb = Math.ceil(totalWeight / 80);
  const bags60lb = Math.ceil(totalWeight / 60);
  const bags40lb = Math.ceil(totalWeight / 40);
  
  return {
    bags80lb,
    bags60lb,
    bags40lb,
    totalWeight
  };
}

/**
 * Calculate concrete cost
 */
export function calculateConcreteCost(
  volume: number, 
  volumeUnit: string, 
  costPerUnit: number, 
  costUnit: string
): {
  totalCost: number;
  costPerCubicYard: number;
  costPerCubicMeter: number;
} {
  // Convert volume to cubic yards
  let volumeYd3: number;
  
  if (volumeUnit === 'yd³') {
    volumeYd3 = volume;
  } else if (volumeUnit === 'm³') {
    volumeYd3 = volume * 1.30795062; // m³ to yd³
  } else if (volumeUnit === 'ft³') {
    volumeYd3 = volume / 27; // ft³ to yd³
  } else {
    throw new Error(`Unknown volume unit: ${volumeUnit}`);
  }
  
  // Calculate costs
  const totalCost = volumeYd3 * costPerUnit;
  const costPerCubicYard = costPerUnit;
  const costPerCubicMeter = costPerUnit / 1.30795062; // yd³ to m³
  
  return {
    totalCost,
    costPerCubicYard,
    costPerCubicMeter
  };
}

/**
 * Calculate concrete curing time
 */
export function calculateCuringTime(
  thickness: number, 
  unitSystem: 'metric' | 'imperial',
  temperature: number = 20, // Celsius
  humidity: number = 70 // percentage
): {
  minimumDays: number;
  recommendedDays: number;
  fullStrengthDays: number;
} {
  // Convert thickness to inches
  let thicknessInches: number;
  
  if (unitSystem === 'metric') {
    thicknessInches = thickness * 39.3701; // meters to inches
  } else {
    thicknessInches = thickness * 12; // feet to inches
  }
  
  // Base curing times (in days)
  let baseCuring = 7;
  
  // Adjust for thickness
  if (thicknessInches > 12) {
    baseCuring += Math.ceil((thicknessInches - 12) / 6);
  }
  
  // Adjust for temperature
  if (temperature < 10) {
    baseCuring *= 1.5;
  } else if (temperature > 30) {
    baseCuring *= 0.8;
  }
  
  // Adjust for humidity
  if (humidity < 50) {
    baseCuring *= 1.2;
  } else if (humidity > 90) {
    baseCuring *= 0.9;
  }
  
  return {
    minimumDays: Math.ceil(baseCuring * 0.5),
    recommendedDays: Math.ceil(baseCuring),
    fullStrengthDays: Math.ceil(baseCuring * 4)
  };
}

/**
 * Calculate concrete mix ratios
 */
export function calculateMixRatios(
  volume: number, 
  volumeUnit: string, 
  mixType: 'standard' | 'high-strength' | 'lightweight' = 'standard'
): {
  cement: number;
  sand: number;
  gravel: number;
  water: number;
  cementUnit: string;
  sandUnit: string;
  gravelUnit: string;
  waterUnit: string;
} {
  // Convert volume to cubic yards
  let volumeYd3: number;
  
  if (volumeUnit === 'yd³') {
    volumeYd3 = volume;
  } else if (volumeUnit === 'm³') {
    volumeYd3 = volume * 1.30795062; // m³ to yd³
  } else if (volumeUnit === 'ft³') {
    volumeYd3 = volume / 27; // ft³ to yd³
  } else {
    throw new Error(`Unknown volume unit: ${volumeUnit}`);
  }
  
  // Mix ratios (parts by volume)
  let cement: number;
  let sand: number;
  let gravel: number;
  let water: number;
  
  switch (mixType) {
    case 'standard':
      cement = volumeYd3 * 6; // 6 bags per cubic yard
      sand = volumeYd3 * 0.5; // 0.5 cubic yards
      gravel = volumeYd3 * 0.75; // 0.75 cubic yards
      water = volumeYd3 * 40; // 40 gallons
      break;
    case 'high-strength':
      cement = volumeYd3 * 7; // 7 bags per cubic yard
      sand = volumeYd3 * 0.4; // 0.4 cubic yards
      gravel = volumeYd3 * 0.6; // 0.6 cubic yards
      water = volumeYd3 * 35; // 35 gallons
      break;
    case 'lightweight':
      cement = volumeYd3 * 5; // 5 bags per cubic yard
      sand = volumeYd3 * 0.6; // 0.6 cubic yards
      gravel = volumeYd3 * 0.9; // 0.9 cubic yards
      water = volumeYd3 * 45; // 45 gallons
      break;
    default:
      throw new Error(`Unknown mix type: ${mixType}`);
  }
  
  return {
    cement,
    sand,
    gravel,
    water,
    cementUnit: 'bags (94 lb)',
    sandUnit: 'yd³',
    gravelUnit: 'yd³',
    waterUnit: 'gallons'
  };
}

/**
 * Format concrete results for display
 */
export function formatConcreteResults(output: ConcreteOutput): {
  volumeFormatted: string;
  weightFormatted: string;
} {
  return {
    volumeFormatted: `${formatNumber(output.volume, { precision: 2 })} ${output.volumeUnit}`,
    weightFormatted: `${formatNumber(output.weight, { precision: 0 })} ${output.weightUnit}`
  };
}
