import { ProbabilityInput, ProbabilityOutput } from '../schemas';

export function computeProbability(input: ProbabilityInput): ProbabilityOutput {
  const { favorable, total, operation, probability2 } = input;

  if (favorable < 0 || total <= 0) {
    throw new Error('Favorable outcomes must be non-negative and total must be positive');
  }

  if (favorable > total) {
    throw new Error('Favorable outcomes cannot exceed total outcomes');
  }

  let probability = 0;
  let operationDesc = '';

  switch (operation) {
    case 'simple':
      probability = favorable / total;
      operationDesc = 'Simple Probability';
      break;

    case 'complement':
      probability = 1 - (favorable / total);
      operationDesc = 'Complement Probability';
      break;

    case 'independent':
      if (!probability2 || probability2 < 0 || probability2 > 1) {
        throw new Error('Second probability must be between 0 and 1 for independent events');
      }
      probability = (favorable / total) * probability2;
      operationDesc = 'Independent Events';
      break;

    case 'dependent':
      if (!probability2 || probability2 < 0 || probability2 > 1) {
        throw new Error('Second probability must be between 0 and 1 for dependent events');
      }
      probability = (favorable / total) * probability2;
      operationDesc = 'Dependent Events';
      break;

    default:
      throw new Error('Invalid operation');
  }

  const percentage = probability * 100;
  const odds = probability > 0 ? `${Math.round((1 - probability) / probability * 100) / 100}:1` : '0:1';

  return {
    probability: Math.round(probability * 10000) / 10000,
    percentage: Math.round(percentage * 100) / 100,
    odds,
    operation: operationDesc
  };
}
