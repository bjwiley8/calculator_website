import { WaistHipInput, WaistHipOutput } from '../schemas';

export function computeWaistHipRatio(input: WaistHipInput): WaistHipOutput {
  const { waist, hip, gender } = input;

  if (waist <= 0 || hip <= 0) {
    throw new Error('Waist and hip measurements must be positive');
  }

  if (waist >= hip) {
    throw new Error('Waist measurement should be less than hip measurement');
  }

  const ratio = waist / hip;

  let category = '';
  let riskLevel = '';

  if (gender === 'male') {
    if (ratio < 0.9) {
      category = 'Low Risk';
      riskLevel = 'Low';
    } else if (ratio < 1.0) {
      category = 'Moderate Risk';
      riskLevel = 'Moderate';
    } else {
      category = 'High Risk';
      riskLevel = 'High';
    }
  } else {
    if (ratio < 0.8) {
      category = 'Low Risk';
      riskLevel = 'Low';
    } else if (ratio < 0.85) {
      category = 'Moderate Risk';
      riskLevel = 'Moderate';
    } else {
      category = 'High Risk';
      riskLevel = 'High';
    }
  }

  return {
    ratio: Math.round(ratio * 1000) / 1000,
    category,
    riskLevel,
    waist,
    hip
  };
}
