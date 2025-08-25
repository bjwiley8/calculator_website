import { FlooringInput, FlooringOutput } from '../schemas';

export function computeFlooring(input: FlooringInput): FlooringOutput {
  const { length, width, wastePercentage, unitCost } = input;

  if (length <= 0 || width <= 0) {
    throw new Error('Length and width must be positive');
  }

  if (wastePercentage < 0 || wastePercentage > 50) {
    throw new Error('Waste percentage must be between 0 and 50');
  }

  const area = length * width;
  const wasteArea = area * (wastePercentage / 100);
  const totalArea = area + wasteArea;
  const totalCost = totalArea * unitCost;

  return {
    area,
    wasteArea,
    totalArea,
    totalCost,
    wastePercentage
  };
}
