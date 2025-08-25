import { HeartRateInput, HeartRateOutput } from '../schemas';

export function computeHeartRate(input: HeartRateInput): HeartRateOutput {
  const { age, restingHeartRate, fitnessLevel } = input;

  if (age <= 0 || restingHeartRate <= 0) {
    throw new Error('Age and resting heart rate must be positive');
  }

  if (restingHeartRate > 100) {
    throw new Error('Resting heart rate seems unusually high');
  }

  // Calculate max heart rate using Tanaka formula (more accurate than 220-age)
  const maxHeartRate = 208 - (0.7 * age);

  // Calculate heart rate reserve
  const heartRateReserve = maxHeartRate - restingHeartRate;

  // Define heart rate zones based on fitness level
  const zones = {
    beginner: {
      zone1: { min: 0.5, max: 0.6, description: 'Very Light - Recovery' },
      zone2: { min: 0.6, max: 0.7, description: 'Light - Fat Burning' },
      zone3: { min: 0.7, max: 0.8, description: 'Moderate - Aerobic' },
      zone4: { min: 0.8, max: 0.9, description: 'Hard - Threshold' },
      zone5: { min: 0.9, max: 1.0, description: 'Maximum - Anaerobic' }
    },
    intermediate: {
      zone1: { min: 0.5, max: 0.65, description: 'Very Light - Recovery' },
      zone2: { min: 0.65, max: 0.75, description: 'Light - Fat Burning' },
      zone3: { min: 0.75, max: 0.85, description: 'Moderate - Aerobic' },
      zone4: { min: 0.85, max: 0.95, description: 'Hard - Threshold' },
      zone5: { min: 0.95, max: 1.0, description: 'Maximum - Anaerobic' }
    },
    advanced: {
      zone1: { min: 0.5, max: 0.7, description: 'Very Light - Recovery' },
      zone2: { min: 0.7, max: 0.8, description: 'Light - Fat Burning' },
      zone3: { min: 0.8, max: 0.9, description: 'Moderate - Aerobic' },
      zone4: { min: 0.9, max: 0.95, description: 'Hard - Threshold' },
      zone5: { min: 0.95, max: 1.0, description: 'Maximum - Anaerobic' }
    }
  };

  const levelZones = zones[fitnessLevel];

  const targetZones = {
    zone1: {
      min: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone1.min)),
      max: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone1.max)),
      description: levelZones.zone1.description
    },
    zone2: {
      min: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone2.min)),
      max: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone2.max)),
      description: levelZones.zone2.description
    },
    zone3: {
      min: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone3.min)),
      max: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone3.max)),
      description: levelZones.zone3.description
    },
    zone4: {
      min: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone4.min)),
      max: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone4.max)),
      description: levelZones.zone4.description
    },
    zone5: {
      min: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone5.min)),
      max: Math.round(restingHeartRate + (heartRateReserve * levelZones.zone5.max)),
      description: levelZones.zone5.description
    }
  };

  return {
    maxHeartRate: Math.round(maxHeartRate),
    restingHeartRate,
    targetZones
  };
}
