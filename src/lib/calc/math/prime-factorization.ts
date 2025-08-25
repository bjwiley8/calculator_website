import { PrimeFactorizationInput, PrimeFactorizationOutput } from '../schemas';
import { formatNumber } from '../format';

/**
 * Calculate prime factorization of a number
 */
export function computePrimeFactorization(input: PrimeFactorizationInput): PrimeFactorizationOutput {
  const { number } = input;
  
  // Validate input
  if (number <= 0) {
    throw new Error('Number must be positive');
  }
  
  if (number === 1) {
    return {
      factors: [{ prime: 1, exponent: 1 }],
      factorization: '1'
    };
  }
  
  // Get prime factors
  const factors = getPrimeFactors(number);
  
  // Convert to array format
  const factorsArray = Array.from(factors.entries()).map(([prime, exponent]) => ({
    prime,
    exponent
  }));
  
  // Sort by prime value
  factorsArray.sort((a, b) => a.prime - b.prime);
  
  // Generate factorization string
  const factorization = generateFactorizationString(factorsArray);
  
  return {
    factors: factorsArray,
    factorization
  };
}

/**
 * Get prime factors of a number
 */
function getPrimeFactors(n: number): Map<number, number> {
  const factors = new Map<number, number>();
  let num = n;
  
  // Handle 2 separately
  while (num % 2 === 0) {
    factors.set(2, (factors.get(2) || 0) + 1);
    num = num / 2;
  }
  
  // Check odd numbers up to sqrt(num)
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    while (num % i === 0) {
      factors.set(i, (factors.get(i) || 0) + 1);
      num = num / i;
    }
  }
  
  // If num is a prime number greater than 2
  if (num > 2) {
    factors.set(num, (factors.get(num) || 0) + 1);
  }
  
  return factors;
}

/**
 * Generate factorization string
 */
function generateFactorizationString(factors: Array<{prime: number; exponent: number}>): string {
  if (factors.length === 0) return '1';
  
  return factors.map(factor => {
    if (factor.exponent === 1) {
      return factor.prime.toString();
    } else {
      return `${factor.prime}^${factor.exponent}`;
    }
  }).join(' × ');
}

/**
 * Check if a number is prime
 */
export function isPrime(n: number): boolean {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) {
      return false;
    }
  }
  
  return true;
}

/**
 * Find all prime numbers up to n using Sieve of Eratosthenes
 */
export function findPrimesUpTo(n: number): number[] {
  if (n < 2) return [];
  
  const sieve = new Array(n + 1).fill(true);
  sieve[0] = sieve[1] = false;
  
  for (let i = 2; i * i <= n; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= n; j += i) {
        sieve[j] = false;
      }
    }
  }
  
  const primes: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (sieve[i]) {
      primes.push(i);
    }
  }
  
  return primes;
}

/**
 * Find the next prime number after n
 */
export function findNextPrime(n: number): number {
  if (n <= 1) return 2;
  
  let candidate = n + 1;
  if (candidate % 2 === 0) candidate++;
  
  while (!isPrime(candidate)) {
    candidate += 2;
  }
  
  return candidate;
}

/**
 * Find the previous prime number before n
 */
export function findPreviousPrime(n: number): number {
  if (n <= 2) return -1; // No previous prime
  
  let candidate = n - 1;
  if (candidate % 2 === 0) candidate--;
  
  while (candidate > 1 && !isPrime(candidate)) {
    candidate -= 2;
  }
  
  return candidate > 1 ? candidate : -1;
}

/**
 * Calculate the number of divisors
 */
export function countDivisors(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  const factors = getPrimeFactors(n);
  let count = 1;
  
  for (const exponent of factors.values()) {
    count *= (exponent + 1);
  }
  
  return count;
}

/**
 * Calculate the sum of divisors
 */
export function sumDivisors(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  const factors = getPrimeFactors(n);
  let sum = 1;
  
  for (const [prime, exponent] of factors) {
    sum *= (Math.pow(prime, exponent + 1) - 1) / (prime - 1);
  }
  
  return sum;
}

/**
 * Calculate Euler's totient function φ(n)
 */
export function eulerTotient(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  const factors = getPrimeFactors(n);
  let result = n;
  
  for (const prime of factors.keys()) {
    result *= (1 - 1 / prime);
  }
  
  return Math.round(result);
}

/**
 * Check if two numbers are coprime (GCD = 1)
 */
export function areCoprime(a: number, b: number): boolean {
  return gcd(a, b) === 1;
}

/**
 * Calculate GCD using Euclidean algorithm
 */
function gcd(a: number, b: number): number {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * Find all factors of a number
 */
export function findAllFactors(n: number): number[] {
  if (n <= 0) return [];
  if (n === 1) return [1];
  
  const factors: number[] = [];
  const sqrt = Math.sqrt(n);
  
  for (let i = 1; i <= sqrt; i++) {
    if (n % i === 0) {
      factors.push(i);
      if (i !== n / i) {
        factors.push(n / i);
      }
    }
  }
  
  return factors.sort((a, b) => a - b);
}

/**
 * Calculate the product of all factors
 */
export function productOfFactors(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  const factors = findAllFactors(n);
  return factors.reduce((product, factor) => product * factor, 1);
}

/**
 * Check if a number is perfect (sum of proper divisors equals the number)
 */
export function isPerfect(n: number): boolean {
  if (n <= 1) return false;
  
  const properDivisors = findAllFactors(n).filter(factor => factor < n);
  const sum = properDivisors.reduce((sum, factor) => sum + factor, 0);
  
  return sum === n;
}

/**
 * Check if a number is abundant (sum of proper divisors exceeds the number)
 */
export function isAbundant(n: number): boolean {
  if (n <= 1) return false;
  
  const properDivisors = findAllFactors(n).filter(factor => factor < n);
  const sum = properDivisors.reduce((sum, factor) => sum + factor, 0);
  
  return sum > n;
}

/**
 * Check if a number is deficient (sum of proper divisors is less than the number)
 */
export function isDeficient(n: number): boolean {
  if (n <= 1) return false;
  
  const properDivisors = findAllFactors(n).filter(factor => factor < n);
  const sum = properDivisors.reduce((sum, factor) => sum + factor, 0);
  
  return sum < n;
}

/**
 * Calculate the radical of a number (product of distinct prime factors)
 */
export function calculateRadical(n: number): number {
  if (n <= 1) return n;
  
  const factors = getPrimeFactors(n);
  let radical = 1;
  
  for (const prime of factors.keys()) {
    radical *= prime;
  }
  
  return radical;
}

/**
 * Calculate the square-free part of a number
 */
export function calculateSquareFreePart(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  const factors = getPrimeFactors(n);
  let squareFreePart = 1;
  
  for (const [prime, exponent] of factors) {
    if (exponent % 2 === 1) {
      squareFreePart *= prime;
    }
  }
  
  return squareFreePart;
}

/**
 * Calculate the square part of a number
 */
export function calculateSquarePart(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  const factors = getPrimeFactors(n);
  let squarePart = 1;
  
  for (const [prime, exponent] of factors) {
    if (exponent >= 2) {
      squarePart *= Math.pow(prime, Math.floor(exponent / 2));
    }
  }
  
  return squarePart;
}

/**
 * Format prime factorization results for display
 */
export function formatPrimeFactorizationResults(output: PrimeFactorizationOutput): {
  factorizationFormatted: string;
  factorsFormatted: string;
  countFormatted: string;
} {
  const count = output.factors.reduce((sum, factor) => sum + factor.exponent, 0);
  
  return {
    factorizationFormatted: output.factorization,
    factorsFormatted: output.factors.map(f => `${f.prime}${f.exponent > 1 ? `^${f.exponent}` : ''}`).join(' × '),
    countFormatted: formatNumber(count, { precision: 0 })
  };
}
