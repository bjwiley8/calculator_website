import { RoofingInput, RoofingOutput } from '../schemas';

export function computeRoofing(input: RoofingInput): RoofingOutput {
  const { length, width, pitch, wastePercentage, unitCost } = input;

  if (length <= 0 || width <= 0) {
    throw new Error('Length and width must be positive');
  }

  if (pitch < 0 || pitch > 45) {
    throw new Error('Pitch must be between 0 and 45 degrees');
  }

  if (wastePercentage < 0 || wastePercentage > 50) {
    throw new Error('Waste percentage must be between 0 and 50');
  }

  const area = length * width;
  const pitchRadians = (pitch * Math.PI) / 180;
  const roofArea = area / Math.cos(pitchRadians);
  const wasteArea = roofArea * (wastePercentage / 100);
  const totalArea = roofArea + wasteArea;
  const totalCost = totalArea * unitCost;

  return {
    area,
    roofArea,
    wasteArea,
    totalArea,
    totalCost,
    pitch
  };
}
