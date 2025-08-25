import { GCDLCMInput, GCDLCMOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Calculate GCD and LCM for a set of numbers
 */
export function computeGCDLCM(input: GCDLCMInput): GCDLCMOutput {
  const { numbers } = input;
  
  // Validate inputs
  if (numbers.length === 0) {
    throw new Error('At least one number is required');
  }
  
  if (numbers.length === 1) {
    const num = Math.abs(numbers[0]);
    return {
      gcd: num,
      lcm: num
    };
  }
  
  // Calculate GCD
  const gcd = calculateGCD(numbers);
  
  // Calculate LCM
  const lcm = calculateLCM(numbers);
  
  return {
    gcd,
    lcm
  };
}

/**
 * Calculate Greatest Common Divisor using Euclidean algorithm
 */
export function calculateGCD(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  if (numbers.length === 1) return Math.abs(numbers[0]);
  
  let result = Math.abs(numbers[0]);
  
  for (let i = 1; i < numbers.length; i++) {
    result = gcdTwoNumbers(result, Math.abs(numbers[i]));
    
    if (result === 1) {
      break; // GCD of 1 means numbers are coprime
    }
  }
  
  return result;
}

/**
 * Calculate GCD of two numbers using Euclidean algorithm
 */
function gcdTwoNumbers(a: number, b: number): number {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * Calculate Least Common Multiple
 */
export function calculateLCM(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  if (numbers.length === 1) return Math.abs(numbers[0]);
  
  let result = Math.abs(numbers[0]);
  
  for (let i = 1; i < numbers.length; i++) {
    result = lcmTwoNumbers(result, Math.abs(numbers[i]));
  }
  
  return result;
}

/**
 * Calculate LCM of two numbers using GCD
 * LCM(a, b) = |a * b| / GCD(a, b)
 */
function lcmTwoNumbers(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  
  const gcd = gcdTwoNumbers(a, b);
  return Math.abs(a * b) / gcd;
}

/**
 * Check if two numbers are coprime (GCD = 1)
 */
export function areCoprime(a: number, b: number): boolean {
  return gcdTwoNumbers(Math.abs(a), Math.abs(b)) === 1;
}

/**
 * Find all coprime pairs in a set of numbers
 */
export function findCoprimePairs(numbers: number[]): Array<{a: number; b: number}> {
  const pairs: Array<{a: number; b: number}> = [];
  
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (areCoprime(numbers[i], numbers[j])) {
        pairs.push({ a: numbers[i], b: numbers[j] });
      }
    }
  }
  
  return pairs;
}

/**
 * Calculate extended GCD (Bézout's identity)
 * Returns { gcd, x, y } where gcd = ax + by
 */
export function extendedGCD(a: number, b: number): {
  gcd: number;
  x: number;
  y: number;
} {
  if (b === 0) {
    return { gcd: a, x: 1, y: 0 };
  }
  
  const result = extendedGCD(b, a % b);
  return {
    gcd: result.gcd,
    x: result.y,
    y: result.x - Math.floor(a / b) * result.y
  };
}

/**
 * Calculate modular multiplicative inverse
 * Returns x where (a * x) % m = 1
 */
export function modularInverse(a: number, m: number): number | null {
  const result = extendedGCD(a, m);
  
  if (result.gcd !== 1) {
    return null; // Inverse doesn't exist
  }
  
  // Ensure result is positive
  let x = result.x % m;
  if (x < 0) {
    x += m;
  }
  
  return x;
}

/**
 * Calculate GCD using prime factorization method
 */
export function calculateGCDByFactorization(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  if (numbers.length === 1) return Math.abs(numbers[0]);
  
  // Get prime factors for each number
  const factorizations = numbers.map(num => getPrimeFactors(Math.abs(num)));
  
  // Find common prime factors with minimum exponents
  const commonFactors = new Map<number, number>();
  
  // Initialize with first number's factors
  for (const [prime, exponent] of factorizations[0]) {
    commonFactors.set(prime, exponent);
  }
  
  // Find minimum exponents for common primes
  for (let i = 1; i < factorizations.length; i++) {
    for (const [prime, exponent] of commonFactors) {
      const currentExponent = factorizations[i].get(prime) || 0;
      commonFactors.set(prime, Math.min(exponent, currentExponent));
    }
  }
  
  // Calculate GCD from common factors
  let gcd = 1;
  for (const [prime, exponent] of commonFactors) {
    gcd *= Math.pow(prime, exponent);
  }
  
  return gcd;
}

/**
 * Calculate LCM using prime factorization method
 */
export function calculateLCMByFactorization(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  if (numbers.length === 1) return Math.abs(numbers[0]);
  
  // Get prime factors for each number
  const factorizations = numbers.map(num => getPrimeFactors(Math.abs(num)));
  
  // Find all prime factors with maximum exponents
  const allFactors = new Map<number, number>();
  
  for (const factorization of factorizations) {
    for (const [prime, exponent] of factorization) {
      const currentExponent = allFactors.get(prime) || 0;
      allFactors.set(prime, Math.max(currentExponent, exponent));
    }
  }
  
  // Calculate LCM from all factors
  let lcm = 1;
  for (const [prime, exponent] of allFactors) {
    lcm *= Math.pow(prime, exponent);
  }
  
  return lcm;
}

/**
 * Get prime factorization of a number
 */
function getPrimeFactors(n: number): Map<number, number> {
  const factors = new Map<number, number>();
  
  if (n <= 1) {
    factors.set(n, 1);
    return factors;
  }
  
  // Handle 2 separately
  while (n % 2 === 0) {
    factors.set(2, (factors.get(2) || 0) + 1);
    n = n / 2;
  }
  
  // Check odd numbers up to sqrt(n)
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    while (n % i === 0) {
      factors.set(i, (factors.get(i) || 0) + 1);
      n = n / i;
    }
  }
  
  // If n is a prime number greater than 2
  if (n > 2) {
    factors.set(n, (factors.get(n) || 0) + 1);
  }
  
  return factors;
}

/**
 * Calculate GCD using binary GCD algorithm (Stein's algorithm)
 */
export function binaryGCD(a: number, b: number): number {
  let u = Math.abs(a);
  let v = Math.abs(b);
  
  if (u === 0) return v;
  if (v === 0) return u;
  
  // Find the greatest power of 2 dividing both u and v
  let shift = 0;
  while (((u | v) & 1) === 0) {
    u >>= 1;
    v >>= 1;
    shift++;
  }
  
  // Remove all factors of 2 from u
  while ((u & 1) === 0) {
    u >>= 1;
  }
  
  // Now u is odd
  do {
    // Remove all factors of 2 from v
    while ((v & 1) === 0) {
      v >>= 1;
    }
    
    // Now u and v are both odd
    if (u > v) {
      [u, v] = [v, u]; // Swap u and v
    }
    
    v = v - u;
  } while (v !== 0);
  
  return u << shift;
}

/**
 * Calculate GCD and LCM for fractions
 */
export function calculateFractionGCDLCM(
  numerators: number[], 
  denominators: number[]
): {
  gcd: number;
  lcm: number;
  simplifiedNumerators: number[];
  simplifiedDenominators: number[];
} {
  if (numerators.length !== denominators.length) {
    throw new Error('Numerators and denominators arrays must have the same length');
  }
  
  // Calculate GCD of numerators and LCM of denominators
  const numeratorGCD = calculateGCD(numerators);
  const denominatorLCM = calculateLCM(denominators);
  
  // Simplify fractions
  const simplifiedNumerators = numerators.map(num => num / numeratorGCD);
  const simplifiedDenominators = denominators.map(den => den / numeratorGCD);
  
  return {
    gcd: numeratorGCD,
    lcm: denominatorLCM,
    simplifiedNumerators,
    simplifiedDenominators
  };
}

/**
 * Format GCD/LCM results for display
 */
export function formatGCDLCMResults(output: GCDLCMOutput): {
  gcdFormatted: string;
  lcmFormatted: string;
} {
  return {
    gcdFormatted: formatNumber(output.gcd, { precision: 0 }),
    lcmFormatted: formatNumber(output.lcm, { precision: 0 })
  };
}
