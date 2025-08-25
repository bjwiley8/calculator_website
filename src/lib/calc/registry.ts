import { CalculatorDef } from './schemas';
import { computeMortgage } from './finance/mortgage';
import { computeCompoundInterest } from './finance/compound-interest';
import { computeSavings } from './finance/savings';
import { computeBMI } from './health/bmi';
import { computeBMR } from './health/bmr-tdee';
import { computeBodyFat } from './health/bodyfat-navy';
import { computePercentageChange } from './math/percentage-change';
import { computeGCDLCM } from './math/gcd-lcm';
import { computePrimeFactorization } from './math/prime-factorization';
import { computeTemperature } from './converter/temperature';
import { computeDataUnits } from './converter/data-units';
import { computeConcrete } from './construction/concrete';
import { computePaint } from './construction/paint';
import { computeDateDiff } from './datetime/date-diff';
import { computeLoanComparison } from './finance/loan-comparison';
import { computeROI } from './finance/roi';
import { computeSimpleInterest } from './finance/simple-interest';
import { computeDepreciation } from './finance/depreciation';
import { computeBreakEven } from './finance/break-even';
import { computeStatistics } from './math/statistics';
import { computeArea } from './math/area';
import { computeVolume } from './math/volume';
import { computeCalorie } from './health/calorie';
import { computeMacro } from './health/macro';
import { computeHeartRate } from './health/heart-rate';
import { computeWeight } from './converter/weight';
import { computeSpeed } from './converter/speed';
import { computePressure } from './converter/pressure';
import { computeEnergy } from './converter/energy';
import { computeFlooring } from './construction/flooring';
import { computeRoofing } from './construction/roofing';
import { computeDeck } from './construction/deck';
import { computePercentage } from './math/percentage';
import { computeFraction } from './math/fraction';
import { computeScientific } from './math/scientific';
import { computeTime } from './datetime/time-calculator';
import { computeAge } from './datetime/age';
import { computeTimeZone } from './datetime/timezone';
import { computeAmortization } from './finance/amortization';
import { computePresentValue } from './finance/present-value';
import { computeFutureValue } from './finance/future-value';
import { computeIdealWeight } from './health/ideal-weight';
import { computeBodyFat as computeBodyFatPercentage } from './health/body-fat-percentage';
import { computeWaistHipRatio } from './health/waist-hip-ratio';
import { computePermutation } from './math/permutation';
import { computeProbability } from './math/probability';
import { computeStandardDeviation } from './math/standard-deviation';
import { computeLength } from './converter/length';
import { computeCurrency } from './converter/currency';
import { computeNumberBase } from './converter/number-base';

// Finance Calculators
export const mortgageCalculator: CalculatorDef<any, any> = {
  id: 'mortgage',
  title: 'Mortgage Payment Calculator',
  slug: 'mortgage-calculator',
  category: 'finance',
  description: 'Calculate monthly mortgage payments, total interest, and generate amortization schedules.',
  inputs: [
    { id: 'principal', label: 'Loan Amount', type: 'number', unit: 'USD', min: 1000, required: true },
    { id: 'apr', label: 'Annual Interest Rate', type: 'number', unit: '%', min: 0.01, max: 0.20, step: 0.001, required: true },
    { id: 'termMonths', label: 'Loan Term', type: 'number', unit: 'months', min: 12, max: 600, required: true },
    { id: 'tax', label: 'Monthly Property Tax', type: 'number', unit: 'USD', min: 0, required: false },
    { id: 'insurance', label: 'Monthly Insurance', type: 'number', unit: 'USD', min: 0, required: false },
    { id: 'pmi', label: 'Monthly PMI', type: 'number', unit: 'USD', min: 0, required: false }
  ],
  defaults: {
    principal: 300000,
    apr: 0.06,
    termMonths: 360,
    tax: 0,
    insurance: 0,
    pmi: 0
  },
  compute: computeMortgage,
  examples: [
    {
      input: { principal: 300000, apr: 0.06, termMonths: 360, tax: 0, insurance: 0, pmi: 0 },
      output: { 
        monthlyPayment: 1798.65, 
        monthlyPrincipalAndInterest: 1798.65,
        monthlyTax: 0,
        monthlyInsurance: 0,
        monthlyPMI: 0,
        totalPayment: 647514, 
        totalInterest: 347514, 
        schedule: [] 
      }
    }
  ],
  precision: { monthlyPayment: 2, totalPayment: 0, totalInterest: 0 },
  explainerMdx: 'mortgage-calculator.mdx',
  seo: {
    metaDescription: 'Calculate your monthly mortgage payment with our free mortgage calculator. Includes amortization schedule and total interest calculations.',
    faq: [
      { q: 'How is the monthly mortgage payment calculated?', a: 'The monthly payment is calculated using the PMT formula: P * r * (1+r)^n / ((1+r)^n - 1) where r = APR/12 and n = term in months.' },
      { q: 'What is included in the monthly payment?', a: 'The monthly payment includes principal, interest, property tax, insurance, and PMI if applicable.' }
    ]
  }
};

export const compoundInterestCalculator: CalculatorDef<any, any> = {
  id: 'compound-interest',
  title: 'Compound Interest Calculator',
  slug: 'compound-interest-calculator',
  category: 'finance',
  description: 'Calculate how your investments grow with compound interest over time.',
  inputs: [
    { id: 'principal', label: 'Initial Investment', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'rate', label: 'Annual Interest Rate', type: 'number', unit: '%', min: 0.01, max: 50, step: 0.01, required: true },
    { id: 'time', label: 'Time Period', type: 'number', unit: 'years', min: 0.1, max: 100, step: 0.1, required: true },
    { id: 'compoundFrequency', label: 'Compound Frequency', type: 'select', options: [
      { value: '1', label: 'Annually' },
      { value: '2', label: 'Semi-annually' },
      { value: '4', label: 'Quarterly' },
      { value: '12', label: 'Monthly' },
      { value: '365', label: 'Daily' }
    ], required: true }
  ],
  defaults: {
    principal: 10000,
    rate: 5,
    time: 10,
    compoundFrequency: 12
  },
  compute: computeCompoundInterest,
  examples: [
    {
      input: { principal: 10000, rate: 0.05, time: 10, compoundFrequency: 12 },
      output: { finalAmount: 16470.09, interestEarned: 6470.09, effectiveRate: 0.0512 }
    }
  ],
  precision: { finalAmount: 2, interestEarned: 2, effectiveRate: 4 },
  explainerMdx: 'compound-interest-calculator.mdx'
};

export const savingsCalculator: CalculatorDef<any, any> = {
  id: 'savings',
  title: 'Savings Calculator',
  slug: 'savings-calculator',
  category: 'finance',
  description: 'Calculate the future value of regular savings deposits with compound interest.',
  inputs: [
    { id: 'deposit', label: 'Monthly Deposit', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'rate', label: 'Annual Interest Rate', type: 'number', unit: '%', min: 0.01, max: 50, step: 0.01, required: true },
    { id: 'time', label: 'Time Period', type: 'number', unit: 'years', min: 0.1, max: 100, step: 0.1, required: true },
    { id: 'compoundFrequency', label: 'Compound Frequency', type: 'select', options: [
      { value: '12', label: 'Monthly' },
      { value: '4', label: 'Quarterly' },
      { value: '2', label: 'Semi-annually' },
      { value: '1', label: 'Annually' }
    ], required: true },
    { id: 'depositType', label: 'Deposit Timing', type: 'radio', options: [
      { value: 'end', label: 'End of period' },
      { value: 'start', label: 'Start of period' }
    ], required: true }
  ],
  defaults: {
    deposit: 200,
    rate: 4,
    time: 5,
    compoundFrequency: 12,
    depositType: 'end'
  },
  compute: computeSavings,
  examples: [
    {
      input: { deposit: 200, rate: 0.04, time: 5, compoundFrequency: 12, depositType: 'end' },
      output: { finalAmount: 13259.80, totalDeposits: 12000, interestEarned: 1259.80 }
    }
  ],
  precision: { finalAmount: 2, totalDeposits: 0, interestEarned: 2 },
  explainerMdx: 'savings-calculator.mdx'
};

// Health Calculators
export const bmiCalculator: CalculatorDef<any, any> = {
  id: 'bmi',
  title: 'BMI Calculator',
  slug: 'bmi-calculator',
  category: 'health',
  description: 'Calculate your Body Mass Index (BMI) and understand your weight category.',
  inputs: [
    { id: 'weight', label: 'Weight', type: 'number', min: 20, max: 500, required: true },
    { id: 'height', label: 'Height', type: 'number', min: 0.5, max: 3, required: true },
    { id: 'unitSystem', label: 'Unit System', type: 'radio', options: [
      { value: 'metric', label: 'Metric (kg, m)' },
      { value: 'imperial', label: 'Imperial (lb, ft)' }
    ], required: true }
  ],
  defaults: {
    weight: 70,
    height: 1.75,
    unitSystem: 'metric'
  },
  compute: computeBMI,
  examples: [
    {
      input: { weight: 70, height: 1.75, unitSystem: 'metric' },
      output: { bmi: 22.86, category: 'Normal Weight', categoryDescription: 'BMI between 18.5 and 25.0 is considered normal weight and associated with good health.' }
    }
  ],
  precision: { bmi: 1 },
  explainerMdx: 'bmi-calculator.mdx',
  seo: {
    metaDescription: 'Calculate your BMI (Body Mass Index) with our free calculator. Understand your weight category and health implications.',
    faq: [
      { q: 'What is BMI?', a: 'BMI (Body Mass Index) is a measure of body fat based on height and weight that applies to adult men and women.' },
      { q: 'What are the BMI categories?', a: 'BMI categories include: Underweight (<18.5), Normal weight (18.5-24.9), Overweight (25-29.9), and Obese (≥30).' }
    ]
  }
};

export const bmrCalculator: CalculatorDef<any, any> = {
  id: 'bmr',
  title: 'BMR & TDEE Calculator',
  slug: 'bmr-tdee-calculator',
  category: 'health',
  description: 'Calculate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE).',
  inputs: [
    { id: 'weight', label: 'Weight', type: 'number', min: 20, max: 500, required: true },
    { id: 'height', label: 'Height', type: 'number', min: 0.5, max: 3, required: true },
    { id: 'age', label: 'Age', type: 'number', min: 15, max: 120, required: true },
    { id: 'gender', label: 'Gender', type: 'radio', options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ], required: true },
    { id: 'activityLevel', label: 'Activity Level', type: 'select', options: [
      { value: '1.2', label: 'Sedentary (little or no exercise)' },
      { value: '1.375', label: 'Lightly active (light exercise 1-3 days/week)' },
      { value: '1.55', label: 'Moderately active (moderate exercise 3-5 days/week)' },
      { value: '1.725', label: 'Very active (hard exercise 6-7 days/week)' },
      { value: '1.9', label: 'Extremely active (very hard exercise, physical job)' }
    ], required: true },
    { id: 'unitSystem', label: 'Unit System', type: 'radio', options: [
      { value: 'metric', label: 'Metric (kg, m)' },
      { value: 'imperial', label: 'Imperial (lb, ft)' }
    ], required: true }
  ],
  defaults: {
    weight: 70,
    height: 1.75,
    age: 30,
    gender: 'male',
    activityLevel: 1.55,
    unitSystem: 'metric'
  },
  compute: computeBMR,
  examples: [
    {
      input: { weight: 80, height: 1.8, age: 35, gender: 'male', activityLevel: 1.55, unitSystem: 'metric' },
      output: { bmr: 1755, tdee: 2720.25, activityMultiplier: 1.55 }
    }
  ],
  precision: { bmr: 0, tdee: 0, activityMultiplier: 2 },
  explainerMdx: 'bmr-tdee-calculator.mdx'
};

export const bodyFatCalculator: CalculatorDef<any, any> = {
  id: 'body-fat',
  title: 'Body Fat Calculator',
  slug: 'body-fat-calculator',
  category: 'health',
  description: 'Calculate your body fat percentage using the US Navy method.',
  inputs: [
    { id: 'height', label: 'Height', type: 'number', min: 0.5, max: 3, required: true },
    { id: 'neck', label: 'Neck Circumference', type: 'number', min: 20, max: 60, required: true },
    { id: 'waist', label: 'Waist Circumference', type: 'number', min: 40, max: 200, required: true },
    { id: 'gender', label: 'Gender', type: 'radio', options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ], required: true },
    { id: 'unitSystem', label: 'Unit System', type: 'radio', options: [
      { value: 'metric', label: 'Metric (cm)' },
      { value: 'imperial', label: 'Imperial (inches)' }
    ], required: true }
  ],
  defaults: {
    height: 180,
    neck: 40,
    waist: 85,
    gender: 'male',
    unitSystem: 'metric'
  },
  compute: computeBodyFat,
  examples: [
    {
      input: { height: 180, neck: 40, waist: 85, gender: 'male', unitSystem: 'metric' },
      output: { bodyFatPercentage: 14.53, category: 'Fitness' }
    }
  ],
  precision: { bodyFatPercentage: 1 },
  explainerMdx: 'body-fat-calculator.mdx'
};

// Math Calculators
export const percentageChangeCalculator: CalculatorDef<any, any> = {
  id: 'percentage-change',
  title: 'Percentage Change Calculator',
  slug: 'percentage-change-calculator',
  category: 'math',
  description: 'Calculate the percentage change between two values.',
  inputs: [
    { id: 'oldValue', label: 'Original Value', type: 'number', required: true },
    { id: 'newValue', label: 'New Value', type: 'number', required: true }
  ],
  defaults: {
    oldValue: 100,
    newValue: 120
  },
  compute: computePercentageChange,
  examples: [
    {
      input: { oldValue: 45, newValue: 60 },
      output: { change: 15, percentageChange: 33.3333, isIncrease: true }
    }
  ],
  precision: { change: 2, percentageChange: 4 },
  explainerMdx: 'percentage-change-calculator.mdx'
};

export const gcdLcmCalculator: CalculatorDef<any, any> = {
  id: 'gcd-lcm',
  title: 'GCD & LCM Calculator',
  slug: 'gcd-lcm-calculator',
  category: 'math',
  description: 'Calculate the Greatest Common Divisor (GCD) and Least Common Multiple (LCM) of numbers.',
  inputs: [
    { id: 'numbers', label: 'Numbers (comma-separated)', type: 'text', required: true }
  ],
  defaults: {
    numbers: '12, 18, 24'
  },
  compute: (input: any) => {
    const numbers = input.numbers.split(',').map((n: string) => parseInt(n.trim())).filter((n: number) => !isNaN(n));
    return computeGCDLCM({ numbers });
  },
  examples: [
    {
      input: { numbers: '12, 18, 24' },
      output: { gcd: 6, lcm: 72 }
    }
  ],
  precision: { gcd: 0, lcm: 0 },
  explainerMdx: 'gcd-lcm-calculator.mdx'
};

export const primeFactorizationCalculator: CalculatorDef<any, any> = {
  id: 'prime-factorization',
  title: 'Prime Factorization Calculator',
  slug: 'prime-factorization-calculator',
  category: 'math',
  description: 'Find the prime factorization of a number.',
  inputs: [
    { id: 'number', label: 'Number', type: 'number', min: 1, max: 1000000, required: true }
  ],
  defaults: {
    number: 100
  },
  compute: computePrimeFactorization,
  examples: [
    {
      input: { number: 100 },
      output: { factors: [{ prime: 2, exponent: 2 }, { prime: 5, exponent: 2 }], factorization: '2² × 5²' }
    }
  ],
  explainerMdx: 'prime-factorization-calculator.mdx'
};

// Converter Calculators
export const temperatureConverter: CalculatorDef<any, any> = {
  id: 'temperature',
  title: 'Temperature Converter',
  slug: 'temperature-converter',
  category: 'converter',
  description: 'Convert between Celsius, Fahrenheit, and Kelvin temperature scales.',
  inputs: [
    { id: 'temperature', label: 'Temperature', type: 'number', required: true },
    { id: 'fromUnit', label: 'From', type: 'select', options: [
      { value: 'celsius', label: 'Celsius (°C)' },
      { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
      { value: 'kelvin', label: 'Kelvin (K)' }
    ], required: true },
    { id: 'toUnit', label: 'To', type: 'select', options: [
      { value: 'celsius', label: 'Celsius (°C)' },
      { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
      { value: 'kelvin', label: 'Kelvin (K)' }
    ], required: true }
  ],
  defaults: {
    temperature: 25,
    fromUnit: 'celsius',
    toUnit: 'fahrenheit'
  },
  compute: computeTemperature,
  examples: [
    {
      input: { temperature: 25, fromUnit: 'celsius', toUnit: 'fahrenheit' },
      output: { result: 77, formula: '25°C + 273.15 = 298.15K → 77°F' }
    }
  ],
  precision: { result: 2 },
  explainerMdx: 'temperature-converter.mdx'
};

export const dataUnitsConverter: CalculatorDef<any, any> = {
  id: 'data-units',
  title: 'Data Storage Units Converter',
  slug: 'data-units-converter',
  category: 'converter',
  description: 'Convert between different data storage units (SI and IEC standards).',
  inputs: [
    { id: 'value', label: 'Value', type: 'number', min: 0, required: true },
    { id: 'fromUnit', label: 'From Unit', type: 'select', options: [
      { value: 'B', label: 'Bytes (B)' },
      { value: 'KB', label: 'Kilobytes (KB)' },
      { value: 'MB', label: 'Megabytes (MB)' },
      { value: 'GB', label: 'Gigabytes (GB)' },
      { value: 'TB', label: 'Terabytes (TB)' },
      { value: 'KiB', label: 'Kibibytes (KiB)' },
      { value: 'MiB', label: 'Mebibytes (MiB)' },
      { value: 'GiB', label: 'Gibibytes (GiB)' },
      { value: 'TiB', label: 'Tebibytes (TiB)' }
    ], required: true },
    { id: 'toUnit', label: 'To Unit', type: 'select', options: [
      { value: 'B', label: 'Bytes (B)' },
      { value: 'KB', label: 'Kilobytes (KB)' },
      { value: 'MB', label: 'Megabytes (MB)' },
      { value: 'GB', label: 'Gigabytes (GB)' },
      { value: 'TB', label: 'Terabytes (TB)' },
      { value: 'KiB', label: 'Kibibytes (KiB)' },
      { value: 'MiB', label: 'Mebibytes (MiB)' },
      { value: 'GiB', label: 'Gibibytes (GiB)' },
      { value: 'TiB', label: 'Tebibytes (TiB)' }
    ], required: true }
  ],
  defaults: {
    value: 5,
    fromUnit: 'GiB',
    toUnit: 'GB'
  },
  compute: computeDataUnits,
  examples: [
    {
      input: { value: 5, fromUnit: 'GiB', toUnit: 'GB' },
      output: { result: 5.36870912, conversionType: 'IEC' }
    }
  ],
  precision: { result: 8 },
  explainerMdx: 'data-units-converter.mdx'
};

// Construction Calculators
export const concreteCalculator: CalculatorDef<any, any> = {
  id: 'concrete',
  title: 'Concrete Calculator',
  slug: 'concrete-calculator',
  category: 'construction',
  description: 'Calculate concrete volume and weight for slabs, footings, and other structures.',
  inputs: [
    { id: 'length', label: 'Length', type: 'number', min: 0.1, required: true },
    { id: 'width', label: 'Width', type: 'number', min: 0.1, required: true },
    { id: 'thickness', label: 'Thickness', type: 'number', min: 0.01, required: true },
    { id: 'unitSystem', label: 'Unit System', type: 'radio', options: [
      { value: 'metric', label: 'Metric (m, cm)' },
      { value: 'imperial', label: 'Imperial (ft, in)' }
    ], required: true }
  ],
  defaults: {
    length: 20,
    width: 30,
    thickness: 4,
    unitSystem: 'imperial'
  },
  compute: computeConcrete,
  examples: [
    {
      input: { length: 20, width: 30, thickness: 4, unitSystem: 'imperial' },
      output: { volume: 7.41, volumeUnit: 'yd³', weight: 29952, weightUnit: 'lb' }
    }
  ],
  precision: { volume: 2, weight: 0 },
  explainerMdx: 'concrete-calculator.mdx'
};

export const paintCalculator: CalculatorDef<any, any> = {
  id: 'paint',
  title: 'Paint Calculator',
  slug: 'paint-calculator',
  category: 'construction',
  description: 'Calculate paint needed for walls, accounting for doors and windows.',
  inputs: [
    { id: 'length', label: 'Room Length', type: 'number', min: 0.1, required: true },
    { id: 'width', label: 'Room Width', type: 'number', min: 0.1, required: true },
    { id: 'height', label: 'Wall Height', type: 'number', min: 0.1, required: true },
    { id: 'doors', label: 'Number of Doors', type: 'number', min: 0, required: true },
    { id: 'windows', label: 'Number of Windows', type: 'number', min: 0, required: true },
    { id: 'coats', label: 'Number of Coats', type: 'number', min: 1, max: 10, required: true },
    { id: 'coverage', label: 'Paint Coverage', type: 'number', unit: 'ft²/gal', min: 100, max: 500, required: true },
    { id: 'unitSystem', label: 'Unit System', type: 'radio', options: [
      { value: 'metric', label: 'Metric (m)' },
      { value: 'imperial', label: 'Imperial (ft)' }
    ], required: true }
  ],
  defaults: {
    length: 12,
    width: 10,
    height: 8,
    doors: 2,
    windows: 2,
    coats: 2,
    coverage: 350,
    unitSystem: 'imperial'
  },
  compute: computePaint,
  examples: [
    {
      input: { length: 12, width: 10, height: 8, doors: 2, windows: 2, coats: 2, coverage: 350, unitSystem: 'imperial' },
      output: { wallArea: 352, netArea: 302, paintNeeded: 1.61, paintUnit: 'gal' }
    }
  ],
  precision: { wallArea: 0, netArea: 0, paintNeeded: 2 },
  explainerMdx: 'paint-calculator.mdx'
};

// Date & Time Calculators
export const dateDiffCalculator: CalculatorDef<any, any> = {
  id: 'date-diff',
  title: 'Date Difference Calculator',
  slug: 'date-difference-calculator',
  category: 'datetime',
  description: 'Calculate the difference between two dates in days, months, years, and business days.',
  inputs: [
    { id: 'startDate', label: 'Start Date', type: 'text', required: true },
    { id: 'endDate', label: 'End Date', type: 'text', required: true }
  ],
  defaults: {
    startDate: '2024-01-01',
    endDate: '2024-12-31'
  },
  compute: computeDateDiff,
  examples: [
    {
      input: { startDate: '2024-01-01', endDate: '2024-12-31' },
      output: { days: 365, months: 11, years: 0, businessDays: 261 }
    }
  ],
  precision: { days: 0, months: 0, years: 0, businessDays: 0 },
  explainerMdx: 'date-difference-calculator.mdx'
};

// Loan Comparison Calculator
export const loanComparisonCalculator: CalculatorDef<any, any> = {
  id: 'loan-comparison',
  title: 'Loan Comparison Calculator',
  slug: 'loan-comparison-calculator',
  category: 'finance',
  description: 'Compare multiple loan options to find the best deal based on total cost, monthly payments, and interest.',
  inputs: [
    { id: 'loans', label: 'Loan Options', type: 'text', required: true, placeholder: 'JSON array of loan objects' }
  ],
  defaults: {
    loans: JSON.stringify([
      { id: 'Bank A', principal: 300000, apr: 0.06, termMonths: 360 },
      { id: 'Bank B', principal: 300000, apr: 0.055, termMonths: 360 },
      { id: 'Credit Union', principal: 300000, apr: 0.065, termMonths: 360 }
    ])
  },
  compute: computeLoanComparison,
  examples: [
    {
      input: { 
        loans: [
          { id: 'Bank A', principal: 300000, apr: 0.06, termMonths: 360 },
          { id: 'Bank B', principal: 300000, apr: 0.055, termMonths: 360 }
        ]
      },
      output: { 
        comparisons: [],
        bestByTotalPayment: { id: 'Bank B', monthlyPayment: 1704.06, totalPayment: 613461.60, totalInterest: 313461.60, effectiveRate: 0.06 },
        bestByMonthlyPayment: { id: 'Bank B', monthlyPayment: 1704.06, totalPayment: 613461.60, totalInterest: 313461.60, effectiveRate: 0.06 },
        bestByTotalInterest: { id: 'Bank B', monthlyPayment: 1704.06, totalPayment: 613461.60, totalInterest: 313461.60, effectiveRate: 0.06 },
        summary: { totalPayments: [647514, 613461.60], totalInterests: [347514, 313461.60], monthlyPayments: [1798.65, 1704.06] }
      }
    }
  ],
  precision: { monthlyPayment: 2, totalPayment: 0, totalInterest: 0 },
  explainerMdx: 'loan-comparison-calculator.mdx'
};

// ROI Calculator
export const roiCalculator: CalculatorDef<any, any> = {
  id: 'roi',
  title: 'ROI Calculator',
  slug: 'roi-calculator',
  category: 'finance',
  description: 'Calculate Return on Investment (ROI) and annualized ROI for investments.',
  inputs: [
    { id: 'initialInvestment', label: 'Initial Investment', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'finalValue', label: 'Final Value', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'timePeriod', label: 'Time Period', type: 'number', unit: 'years', min: 0.1, step: 0.1, required: true }
  ],
  defaults: {
    initialInvestment: 10000,
    finalValue: 15000,
    timePeriod: 5
  },
  compute: computeROI,
  examples: [
    {
      input: { initialInvestment: 10000, finalValue: 15000, timePeriod: 5 },
      output: { totalReturn: 5000, roi: 50, annualizedROI: 8.45, profitMargin: 33.33, timePeriod: 5 }
    }
  ],
  precision: { totalReturn: 2, roi: 2, annualizedROI: 2, profitMargin: 2 },
  explainerMdx: 'roi-calculator.mdx'
};

// Simple Interest Calculator
export const simpleInterestCalculator: CalculatorDef<any, any> = {
  id: 'simple-interest',
  title: 'Simple Interest Calculator',
  slug: 'simple-interest-calculator',
  category: 'finance',
  description: 'Calculate simple interest on loans and investments.',
  inputs: [
    { id: 'principal', label: 'Principal Amount', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'rate', label: 'Interest Rate', type: 'number', unit: '%', min: 0, step: 0.01, required: true },
    { id: 'time', label: 'Time Period', type: 'number', unit: 'years', min: 0.1, step: 0.1, required: true }
  ],
  defaults: {
    principal: 10000,
    rate: 5,
    time: 2
  },
  compute: computeSimpleInterest,
  examples: [
    {
      input: { principal: 10000, rate: 0.05, time: 2 },
      output: { interest: 1000, totalAmount: 11000, principal: 10000 }
    }
  ],
  precision: { interest: 2, totalAmount: 2, principal: 2 },
  explainerMdx: 'simple-interest-calculator.mdx'
};

// Depreciation Calculator
export const depreciationCalculator: CalculatorDef<any, any> = {
  id: 'depreciation',
  title: 'Depreciation Calculator',
  slug: 'depreciation-calculator',
  category: 'finance',
  description: 'Calculate asset depreciation using straight-line, declining balance, or sum-of-years methods.',
  inputs: [
    { id: 'initialValue', label: 'Initial Value', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'salvageValue', label: 'Salvage Value', type: 'number', unit: 'USD', min: 0, required: true },
    { id: 'usefulLife', label: 'Useful Life', type: 'number', unit: 'years', min: 1, required: true },
    { id: 'method', label: 'Depreciation Method', type: 'select', options: [
      { value: 'straight-line', label: 'Straight Line' },
      { value: 'declining-balance', label: 'Declining Balance' },
      { value: 'sum-of-years', label: 'Sum of Years' }
    ], required: true }
  ],
  defaults: {
    initialValue: 50000,
    salvageValue: 5000,
    usefulLife: 10,
    method: 'straight-line'
  },
  compute: computeDepreciation,
  examples: [
    {
      input: { initialValue: 50000, salvageValue: 5000, usefulLife: 10, method: 'straight-line' },
      output: { annualDepreciation: 4500, totalDepreciation: 45000, bookValue: 5000, depreciationSchedule: [] }
    }
  ],
  precision: { annualDepreciation: 2, totalDepreciation: 2, bookValue: 2 },
  explainerMdx: 'depreciation-calculator.mdx'
};

// Break-Even Calculator
export const breakEvenCalculator: CalculatorDef<any, any> = {
  id: 'break-even',
  title: 'Break-Even Analysis Calculator',
  slug: 'break-even-calculator',
  category: 'finance',
  description: 'Calculate break-even point for business operations.',
  inputs: [
    { id: 'fixedCosts', label: 'Fixed Costs', type: 'number', unit: 'USD', min: 0, required: true },
    { id: 'variableCosts', label: 'Variable Cost per Unit', type: 'number', unit: 'USD', min: 0, required: true },
    { id: 'sellingPrice', label: 'Selling Price per Unit', type: 'number', unit: 'USD', min: 0.01, required: true }
  ],
  defaults: {
    fixedCosts: 10000,
    variableCosts: 5,
    sellingPrice: 15
  },
  compute: computeBreakEven,
  examples: [
    {
      input: { fixedCosts: 10000, variableCosts: 5, sellingPrice: 15 },
      output: { breakEvenUnits: 1000, breakEvenRevenue: 15000, contributionMargin: 10, contributionMarginRatio: 66.67 }
    }
  ],
  precision: { breakEvenUnits: 0, breakEvenRevenue: 2, contributionMargin: 2, contributionMarginRatio: 2 },
  explainerMdx: 'break-even-calculator.mdx'
};

// Statistics Calculator
export const statisticsCalculator: CalculatorDef<any, any> = {
  id: 'statistics',
  title: 'Statistics Calculator',
  slug: 'statistics-calculator',
  category: 'math',
  description: 'Calculate basic statistics including mean, median, mode, variance, and standard deviation.',
  inputs: [
    { id: 'numbers', label: 'Numbers (comma-separated)', type: 'text', required: true, placeholder: '1, 2, 3, 4, 5' }
  ],
  defaults: {
    numbers: '1, 2, 3, 4, 5, 6, 7, 8, 9, 10'
  },
  compute: (input: any) => {
    const numbers = input.numbers.split(',').map((n: string) => parseFloat(n.trim())).filter((n: number) => !isNaN(n));
    return computeStatistics({ numbers });
  },
  examples: [
    {
      input: { numbers: '1, 2, 3, 4, 5' },
      output: { count: 5, sum: 15, mean: 3, median: 3, mode: [1, 2, 3, 4, 5], min: 1, max: 5, range: 4, variance: 2, standardDeviation: 1.41, sortedNumbers: [1, 2, 3, 4, 5] }
    }
  ],
  precision: { mean: 2, median: 2, variance: 2, standardDeviation: 2 },
  explainerMdx: 'statistics-calculator.mdx'
};

// Area Calculator
export const areaCalculator: CalculatorDef<any, any> = {
  id: 'area',
  title: 'Area Calculator',
  slug: 'area-calculator',
  category: 'math',
  description: 'Calculate area and perimeter for various geometric shapes.',
  inputs: [
    { id: 'shape', label: 'Shape', type: 'select', options: [
      { value: 'rectangle', label: 'Rectangle' },
      { value: 'square', label: 'Square' },
      { value: 'circle', label: 'Circle' },
      { value: 'triangle', label: 'Triangle' }
    ], required: true },
    { id: 'width', label: 'Width', type: 'number', min: 0.1, required: false },
    { id: 'height', label: 'Height', type: 'number', min: 0.1, required: false },
    { id: 'radius', label: 'Radius', type: 'number', min: 0.1, required: false },
    { id: 'base', label: 'Base', type: 'number', min: 0.1, required: false },
    { id: 'side', label: 'Side Length', type: 'number', min: 0.1, required: false }
  ],
  defaults: {
    shape: 'rectangle',
    width: 10,
    height: 5
  },
  compute: computeArea,
  examples: [
    {
      input: { shape: 'rectangle', width: 10, height: 5 },
      output: { area: 50, perimeter: 30, shape: 'Rectangle' }
    }
  ],
  precision: { area: 2, perimeter: 2 },
  explainerMdx: 'area-calculator.mdx'
};

// Volume Calculator
export const volumeCalculator: CalculatorDef<any, any> = {
  id: 'volume',
  title: 'Volume Calculator',
  slug: 'volume-calculator',
  category: 'math',
  description: 'Calculate volume and surface area for various 3D shapes.',
  inputs: [
    { id: 'shape', label: 'Shape', type: 'select', options: [
      { value: 'cube', label: 'Cube' },
      { value: 'sphere', label: 'Sphere' },
      { value: 'cylinder', label: 'Cylinder' },
      { value: 'cone', label: 'Cone' },
      { value: 'rectangular-prism', label: 'Rectangular Prism' }
    ], required: true },
    { id: 'length', label: 'Length', type: 'number', min: 0.1, required: false },
    { id: 'width', label: 'Width', type: 'number', min: 0.1, required: false },
    { id: 'height', label: 'Height', type: 'number', min: 0.1, required: false },
    { id: 'radius', label: 'Radius', type: 'number', min: 0.1, required: false },
    { id: 'side', label: 'Side Length', type: 'number', min: 0.1, required: false }
  ],
  defaults: {
    shape: 'cube',
    side: 5
  },
  compute: computeVolume,
  examples: [
    {
      input: { shape: 'cube', side: 5 },
      output: { volume: 125, surfaceArea: 150, shape: 'Cube' }
    }
  ],
  precision: { volume: 2, surfaceArea: 2 },
  explainerMdx: 'volume-calculator.mdx'
};

// Calorie Calculator
export const calorieCalculator: CalculatorDef<any, any> = {
  id: 'calorie',
  title: 'Daily Calorie Calculator',
  slug: 'calorie-calculator',
  category: 'health',
  description: 'Calculate your daily calorie needs based on age, gender, weight, height, and activity level.',
  inputs: [
    { id: 'age', label: 'Age', type: 'number', min: 13, max: 120, required: true },
    { id: 'gender', label: 'Gender', type: 'radio', options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ], required: true },
    { id: 'weight', label: 'Weight', type: 'number', unit: 'kg', min: 30, max: 300, required: true },
    { id: 'height', label: 'Height', type: 'number', unit: 'cm', min: 100, max: 250, required: true },
    { id: 'activityLevel', label: 'Activity Level', type: 'select', options: [
      { value: 'sedentary', label: 'Sedentary (little or no exercise)' },
      { value: 'lightly', label: 'Lightly active (light exercise 1-3 days/week)' },
      { value: 'moderately', label: 'Moderately active (moderate exercise 3-5 days/week)' },
      { value: 'very', label: 'Very active (hard exercise 6-7 days/week)' },
      { value: 'extremely', label: 'Extremely active (very hard exercise, physical job)' }
    ], required: true },
    { id: 'goal', label: 'Goal', type: 'radio', options: [
      { value: 'lose', label: 'Lose Weight' },
      { value: 'maintain', label: 'Maintain Weight' },
      { value: 'gain', label: 'Gain Weight' }
    ], required: true }
  ],
  defaults: {
    age: 30,
    gender: 'male',
    weight: 70,
    height: 175,
    activityLevel: 'moderately',
    goal: 'maintain'
  },
  compute: computeCalorie,
  examples: [
    {
      input: { age: 30, gender: 'male', weight: 70, height: 175, activityLevel: 'moderately', goal: 'maintain' },
      output: { bmr: 1655, tdee: 2565, dailyCalories: 2565, goal: 'maintain', activityLevel: 'moderately' }
    }
  ],
  precision: { bmr: 0, tdee: 0, dailyCalories: 0 },
  explainerMdx: 'calorie-calculator.mdx'
};

// Macro Calculator
export const macroCalculator: CalculatorDef<any, any> = {
  id: 'macro',
  title: 'Macronutrient Calculator',
  slug: 'macro-calculator',
  category: 'health',
  description: 'Calculate your daily macronutrient needs (protein, carbs, fat) based on your calorie goals.',
  inputs: [
    { id: 'calories', label: 'Daily Calories', type: 'number', min: 1000, max: 10000, required: true },
    { id: 'goal', label: 'Goal', type: 'radio', options: [
      { value: 'lose', label: 'Lose Weight' },
      { value: 'maintain', label: 'Maintain Weight' },
      { value: 'gain', label: 'Gain Weight' }
    ], required: true },
    { id: 'weight', label: 'Weight', type: 'number', unit: 'kg', min: 30, max: 300, required: true }
  ],
  defaults: {
    calories: 2000,
    goal: 'maintain',
    weight: 70
  },
  compute: computeMacro,
  examples: [
    {
      input: { calories: 2000, goal: 'maintain', weight: 70 },
      output: { protein: 100, carbs: 275, fat: 56, proteinCalories: 400, carbCalories: 1100, fatCalories: 500 }
    }
  ],
  precision: { protein: 0, carbs: 0, fat: 0, proteinCalories: 0, carbCalories: 0, fatCalories: 0 },
  explainerMdx: 'macro-calculator.mdx'
};

// Heart Rate Calculator
export const heartRateCalculator: CalculatorDef<any, any> = {
  id: 'heart-rate',
  title: 'Heart Rate Zone Calculator',
  slug: 'heart-rate-calculator',
  category: 'health',
  description: 'Calculate your target heart rate zones for different types of training.',
  inputs: [
    { id: 'age', label: 'Age', type: 'number', min: 13, max: 120, required: true },
    { id: 'restingHeartRate', label: 'Resting Heart Rate', type: 'number', unit: 'bpm', min: 40, max: 100, required: true },
    { id: 'fitnessLevel', label: 'Fitness Level', type: 'radio', options: [
      { value: 'beginner', label: 'Beginner' },
      { value: 'intermediate', label: 'Intermediate' },
      { value: 'advanced', label: 'Advanced' }
    ], required: true }
  ],
  defaults: {
    age: 30,
    restingHeartRate: 70,
    fitnessLevel: 'intermediate'
  },
  compute: computeHeartRate,
  examples: [
    {
      input: { age: 30, restingHeartRate: 70, fitnessLevel: 'intermediate' },
      output: { maxHeartRate: 187, restingHeartRate: 70, targetZones: { zone1: { min: 128, max: 138, description: 'Very Light - Recovery' }, zone2: { min: 138, max: 148, description: 'Light - Fat Burning' }, zone3: { min: 148, max: 159, description: 'Moderate - Aerobic' }, zone4: { min: 159, max: 181, description: 'Hard - Threshold' }, zone5: { min: 181, max: 187, description: 'Maximum - Anaerobic' } } }
    }
  ],
  precision: { maxHeartRate: 0 },
  explainerMdx: 'heart-rate-calculator.mdx'
};

// Weight Converter
export const weightConverter: CalculatorDef<any, any> = {
  id: 'weight-converter',
  title: 'Weight Converter',
  slug: 'weight-converter',
  category: 'converter',
  description: 'Convert between different weight units including milligrams, grams, kilograms, pounds, ounces, and tons.',
  inputs: [
    { id: 'value', label: 'Value', type: 'number', min: 0.001, required: true },
    { id: 'fromUnit', label: 'From Unit', type: 'select', options: [
      { value: 'mg', label: 'Milligrams (mg)' },
      { value: 'g', label: 'Grams (g)' },
      { value: 'kg', label: 'Kilograms (kg)' },
      { value: 'lb', label: 'Pounds (lb)' },
      { value: 'oz', label: 'Ounces (oz)' },
      { value: 'ton', label: 'Tons (ton)' }
    ], required: true },
    { id: 'toUnit', label: 'To Unit', type: 'select', options: [
      { value: 'mg', label: 'Milligrams (mg)' },
      { value: 'g', label: 'Grams (g)' },
      { value: 'kg', label: 'Kilograms (kg)' },
      { value: 'lb', label: 'Pounds (lb)' },
      { value: 'oz', label: 'Ounces (oz)' },
      { value: 'ton', label: 'Tons (ton)' }
    ], required: true }
  ],
  defaults: {
    value: 1,
    fromUnit: 'kg',
    toUnit: 'lb'
  },
  compute: computeWeight,
  examples: [
    {
      input: { value: 1, fromUnit: 'kg', toUnit: 'lb' },
      output: { originalValue: 1, originalUnit: 'kg', convertedValue: 2.20462, convertedUnit: 'lb' }
    }
  ],
  precision: { convertedValue: 5 },
  explainerMdx: 'weight-converter.mdx'
};

// Speed Converter
export const speedConverter: CalculatorDef<any, any> = {
  id: 'speed-converter',
  title: 'Speed Converter',
  slug: 'speed-converter',
  category: 'converter',
  description: 'Convert between different speed units including meters per second, kilometers per hour, miles per hour, knots, and feet per second.',
  inputs: [
    { id: 'value', label: 'Value', type: 'number', min: 0.001, required: true },
    { id: 'fromUnit', label: 'From Unit', type: 'select', options: [
      { value: 'mps', label: 'Meters per Second (m/s)' },
      { value: 'kph', label: 'Kilometers per Hour (km/h)' },
      { value: 'mph', label: 'Miles per Hour (mph)' },
      { value: 'knots', label: 'Knots (kt)' },
      { value: 'fps', label: 'Feet per Second (ft/s)' }
    ], required: true },
    { id: 'toUnit', label: 'To Unit', type: 'select', options: [
      { value: 'mps', label: 'Meters per Second (m/s)' },
      { value: 'kph', label: 'Kilometers per Hour (km/h)' },
      { value: 'mph', label: 'Miles per Hour (mph)' },
      { value: 'knots', label: 'Knots (kt)' },
      { value: 'fps', label: 'Feet per Second (ft/s)' }
    ], required: true }
  ],
  defaults: {
    value: 100,
    fromUnit: 'kph',
    toUnit: 'mph'
  },
  compute: computeSpeed,
  examples: [
    {
      input: { value: 100, fromUnit: 'kph', toUnit: 'mph' },
      output: { originalValue: 100, originalUnit: 'kph', convertedValue: 62.1371, convertedUnit: 'mph' }
    }
  ],
  precision: { convertedValue: 4 },
  explainerMdx: 'speed-converter.mdx'
};

// Pressure Converter
export const pressureConverter: CalculatorDef<any, any> = {
  id: 'pressure-converter',
  title: 'Pressure Converter',
  slug: 'pressure-converter',
  category: 'converter',
  description: 'Convert between different pressure units including Pascals, kilopascals, megapascals, bars, atmospheres, and PSI.',
  inputs: [
    { id: 'value', label: 'Value', type: 'number', min: 0.001, required: true },
    { id: 'fromUnit', label: 'From Unit', type: 'select', options: [
      { value: 'pa', label: 'Pascals (Pa)' },
      { value: 'kpa', label: 'Kilopascals (kPa)' },
      { value: 'mpa', label: 'Megapascals (MPa)' },
      { value: 'bar', label: 'Bars (bar)' },
      { value: 'atm', label: 'Atmospheres (atm)' },
      { value: 'psi', label: 'PSI (psi)' }
    ], required: true },
    { id: 'toUnit', label: 'To Unit', type: 'select', options: [
      { value: 'pa', label: 'Pascals (Pa)' },
      { value: 'kpa', label: 'Kilopascals (kPa)' },
      { value: 'mpa', label: 'Megapascals (MPa)' },
      { value: 'bar', label: 'Bars (bar)' },
      { value: 'atm', label: 'Atmospheres (atm)' },
      { value: 'psi', label: 'PSI (psi)' }
    ], required: true }
  ],
  defaults: {
    value: 1,
    fromUnit: 'atm',
    toUnit: 'psi'
  },
  compute: computePressure,
  examples: [
    {
      input: { value: 1, fromUnit: 'atm', toUnit: 'psi' },
      output: { originalValue: 1, originalUnit: 'atm', convertedValue: 14.6959, convertedUnit: 'psi' }
    }
  ],
  precision: { convertedValue: 4 },
  explainerMdx: 'pressure-converter.mdx'
};

// Energy Converter
export const energyConverter: CalculatorDef<any, any> = {
  id: 'energy-converter',
  title: 'Energy Converter',
  slug: 'energy-converter',
  category: 'converter',
  description: 'Convert between different energy units including Joules, kilojoules, calories, kilocalories, watt-hours, and kilowatt-hours.',
  inputs: [
    { id: 'value', label: 'Value', type: 'number', min: 0.001, required: true },
    { id: 'fromUnit', label: 'From Unit', type: 'select', options: [
      { value: 'j', label: 'Joules (J)' },
      { value: 'kj', label: 'Kilojoules (kJ)' },
      { value: 'cal', label: 'Calories (cal)' },
      { value: 'kcal', label: 'Kilocalories (kcal)' },
      { value: 'wh', label: 'Watt-hours (Wh)' },
      { value: 'kwh', label: 'Kilowatt-hours (kWh)' }
    ], required: true },
    { id: 'toUnit', label: 'To Unit', type: 'select', options: [
      { value: 'j', label: 'Joules (J)' },
      { value: 'kj', label: 'Kilojoules (kJ)' },
      { value: 'cal', label: 'Calories (cal)' },
      { value: 'kcal', label: 'Kilocalories (kcal)' },
      { value: 'wh', label: 'Watt-hours (Wh)' },
      { value: 'kwh', label: 'Kilowatt-hours (kWh)' }
    ], required: true }
  ],
  defaults: {
    value: 1,
    fromUnit: 'kcal',
    toUnit: 'kj'
  },
  compute: computeEnergy,
  examples: [
    {
      input: { value: 1, fromUnit: 'kcal', toUnit: 'kj' },
      output: { originalValue: 1, originalUnit: 'kcal', convertedValue: 4.184, convertedUnit: 'kj' }
    }
  ],
  precision: { convertedValue: 4 },
  explainerMdx: 'energy-converter.mdx'
};

// Flooring Calculator
export const flooringCalculator: CalculatorDef<any, any> = {
  id: 'flooring',
  title: 'Flooring Calculator',
  slug: 'flooring-calculator',
  category: 'construction',
  description: 'Calculate flooring materials needed for a room including waste allowance.',
  inputs: [
    { id: 'length', label: 'Room Length', type: 'number', unit: 'ft', min: 0.1, required: true },
    { id: 'width', label: 'Room Width', type: 'number', unit: 'ft', min: 0.1, required: true },
    { id: 'wastePercentage', label: 'Waste Percentage', type: 'number', unit: '%', min: 0, max: 50, step: 1, required: true },
    { id: 'unitCost', label: 'Cost per Square Foot', type: 'number', unit: 'USD', min: 0.01, required: true }
  ],
  defaults: {
    length: 12,
    width: 10,
    wastePercentage: 10,
    unitCost: 5
  },
  compute: computeFlooring,
  examples: [
    {
      input: { length: 12, width: 10, wastePercentage: 10, unitCost: 5 },
      output: { area: 120, wasteArea: 12, totalArea: 132, totalCost: 660, wastePercentage: 10 }
    }
  ],
  precision: { area: 0, wasteArea: 0, totalArea: 0, totalCost: 2 },
  explainerMdx: 'flooring-calculator.mdx'
};

// Roofing Calculator
export const roofingCalculator: CalculatorDef<any, any> = {
  id: 'roofing',
  title: 'Roofing Calculator',
  slug: 'roofing-calculator',
  category: 'construction',
  description: 'Calculate roofing materials needed including pitch factor and waste allowance.',
  inputs: [
    { id: 'length', label: 'Building Length', type: 'number', unit: 'ft', min: 0.1, required: true },
    { id: 'width', label: 'Building Width', type: 'number', unit: 'ft', min: 0.1, required: true },
    { id: 'pitch', label: 'Roof Pitch', type: 'number', unit: 'degrees', min: 0, max: 45, step: 1, required: true },
    { id: 'wastePercentage', label: 'Waste Percentage', type: 'number', unit: '%', min: 0, max: 50, step: 1, required: true },
    { id: 'unitCost', label: 'Cost per Square Foot', type: 'number', unit: 'USD', min: 0.01, required: true }
  ],
  defaults: {
    length: 30,
    width: 20,
    pitch: 6,
    wastePercentage: 15,
    unitCost: 8
  },
  compute: computeRoofing,
  examples: [
    {
      input: { length: 30, width: 20, pitch: 6, wastePercentage: 15, unitCost: 8 },
      output: { area: 600, roofArea: 603.6, wasteArea: 90.5, totalArea: 694.1, totalCost: 5552.8, pitch: 6 }
    }
  ],
  precision: { area: 0, roofArea: 1, wasteArea: 1, totalArea: 1, totalCost: 2 },
  explainerMdx: 'roofing-calculator.mdx'
};

// Deck Calculator
export const deckCalculator: CalculatorDef<any, any> = {
  id: 'deck',
  title: 'Deck Calculator',
  slug: 'deck-calculator',
  category: 'construction',
  description: 'Calculate deck materials including joists and decking boards needed.',
  inputs: [
    { id: 'length', label: 'Deck Length', type: 'number', unit: 'ft', min: 0.1, required: true },
    { id: 'width', label: 'Deck Width', type: 'number', unit: 'ft', min: 0.1, required: true },
    { id: 'joistSpacing', label: 'Joist Spacing', type: 'number', unit: 'ft', min: 0.5, max: 4, step: 0.5, required: true },
    { id: 'boardWidth', label: 'Board Width', type: 'number', unit: 'in', min: 1, max: 12, step: 0.5, required: true },
    { id: 'unitCost', label: 'Cost per Square Foot', type: 'number', unit: 'USD', min: 0.01, required: true }
  ],
  defaults: {
    length: 16,
    width: 12,
    joistSpacing: 2,
    boardWidth: 5.5,
    unitCost: 12
  },
  compute: computeDeck,
  examples: [
    {
      input: { length: 16, width: 12, joistSpacing: 2, boardWidth: 5.5, unitCost: 12 },
      output: { area: 192, joistsNeeded: 7, boardsNeeded: 35, totalCost: 2304, joistSpacing: 2 }
    }
  ],
  precision: { area: 0, joistsNeeded: 0, boardsNeeded: 0, totalCost: 0 },
  explainerMdx: 'deck-calculator.mdx'
};

// Percentage Calculator
export const percentageCalculator: CalculatorDef<any, any> = {
  id: 'percentage',
  title: 'Percentage Calculator',
  slug: 'percentage-calculator',
  category: 'math',
  description: 'Perform various percentage calculations including percentage of, percentage change, and percentage increase/decrease.',
  inputs: [
    { id: 'operation', label: 'Operation', type: 'select', options: [
      { value: 'percentage-of', label: 'Percentage of' },
      { value: 'percentage-change', label: 'Percentage Change' },
      { value: 'increase-by-percentage', label: 'Increase by Percentage' },
      { value: 'decrease-by-percentage', label: 'Decrease by Percentage' },
      { value: 'percentage-difference', label: 'Percentage Difference' }
    ], required: true },
    { id: 'value1', label: 'Value 1', type: 'number', required: true },
    { id: 'value2', label: 'Value 2', type: 'number', required: true }
  ],
  defaults: {
    operation: 'percentage-of',
    value1: 25,
    value2: 100
  },
  compute: computePercentage,
  examples: [
    {
      input: { operation: 'percentage-of', value1: 25, value2: 100 },
      output: { result: 25, description: '25 is 25.00% of 100', operation: 'percentage-of', value1: 25, value2: 100 }
    }
  ],
  precision: { result: 2 },
  explainerMdx: 'percentage-calculator.mdx'
};

// Fraction Calculator
export const fractionCalculator: CalculatorDef<any, any> = {
  id: 'fraction',
  title: 'Fraction Calculator',
  slug: 'fraction-calculator',
  category: 'math',
  description: 'Perform fraction operations including addition, subtraction, multiplication, division, and simplification.',
  inputs: [
    { id: 'operation', label: 'Operation', type: 'select', options: [
      { value: 'simplify', label: 'Simplify' },
      { value: 'add', label: 'Add' },
      { value: 'subtract', label: 'Subtract' },
      { value: 'multiply', label: 'Multiply' },
      { value: 'divide', label: 'Divide' }
    ], required: true },
    { id: 'numerator1', label: 'Numerator 1', type: 'number', required: true },
    { id: 'denominator1', label: 'Denominator 1', type: 'number', min: 1, required: true },
    { id: 'numerator2', label: 'Numerator 2', type: 'number', required: false },
    { id: 'denominator2', label: 'Denominator 2', type: 'number', min: 1, required: false }
  ],
  defaults: {
    operation: 'simplify',
    numerator1: 8,
    denominator1: 12
  },
  compute: computeFraction,
  examples: [
    {
      input: { operation: 'simplify', numerator1: 8, denominator1: 12 },
      output: { result: '2/3', decimal: 0.6667, percentage: 66.67, operation: 'simplify' }
    }
  ],
  precision: { decimal: 4, percentage: 2 },
  explainerMdx: 'fraction-calculator.mdx'
};

// Scientific Calculator
export const scientificCalculator: CalculatorDef<any, any> = {
  id: 'scientific',
  title: 'Scientific Calculator',
  slug: 'scientific-calculator',
  category: 'math',
  description: 'Perform scientific calculations including trigonometric functions, logarithms, square root, and powers.',
  inputs: [
    { id: 'operation', label: 'Operation', type: 'select', options: [
      { value: 'sin', label: 'Sine' },
      { value: 'cos', label: 'Cosine' },
      { value: 'tan', label: 'Tangent' },
      { value: 'log', label: 'Logarithm (base 10)' },
      { value: 'ln', label: 'Natural Logarithm' },
      { value: 'sqrt', label: 'Square Root' },
      { value: 'power', label: 'Power' }
    ], required: true },
    { id: 'value', label: 'Value', type: 'number', required: true },
    { id: 'base', label: 'Base (for log)', type: 'number', min: 0.1, required: false },
    { id: 'exponent', label: 'Exponent (for power)', type: 'number', required: false }
  ],
  defaults: {
    operation: 'sqrt',
    value: 16
  },
  compute: computeScientific,
  examples: [
    {
      input: { operation: 'sqrt', value: 16 },
      output: { result: 4, operation: 'sqrt', input: 16 }
    }
  ],
  precision: { result: 6 },
  explainerMdx: 'scientific-calculator.mdx'
};

// Time Calculator
export const timeCalculator: CalculatorDef<any, any> = {
  id: 'time',
  title: 'Time Calculator',
  slug: 'time-calculator',
  category: 'datetime',
  description: 'Perform time arithmetic operations including addition, subtraction, and adding days to time.',
  inputs: [
    { id: 'operation', label: 'Operation', type: 'select', options: [
      { value: 'add', label: 'Add Times' },
      { value: 'subtract', label: 'Subtract Times' },
      { value: 'add-days', label: 'Add Days to Time' }
    ], required: true },
    { id: 'time1', label: 'Time 1', type: 'text', required: true, placeholder: 'HH:MM' },
    { id: 'time2', label: 'Time 2', type: 'text', required: false, placeholder: 'HH:MM' },
    { id: 'days', label: 'Days', type: 'number', min: 0, required: false }
  ],
  defaults: {
    operation: 'add',
    time1: '08:30',
    time2: '02:15'
  },
  compute: computeTime,
  examples: [
    {
      input: { operation: 'add', time1: '08:30', time2: '02:15' },
      output: { result: '10:45', resultDays: 0, description: '08:30 + 02:15 = 10:45', operation: 'add' }
    }
  ],
  precision: { resultDays: 0 },
  explainerMdx: 'time-calculator.mdx'
};

// Age Calculator
export const ageCalculator: CalculatorDef<any, any> = {
  id: 'age',
  title: 'Age Calculator',
  slug: 'age-calculator',
  category: 'datetime',
  description: 'Calculate exact age in years, months, and days from birth date.',
  inputs: [
    { id: 'birthDate', label: 'Birth Date', type: 'text', required: true, placeholder: 'YYYY-MM-DD' },
    { id: 'targetDate', label: 'Target Date (optional)', type: 'text', required: false, placeholder: 'YYYY-MM-DD' }
  ],
  defaults: {
    birthDate: '1990-01-01'
  },
  compute: computeAge,
  examples: [
    {
      input: { birthDate: '1990-01-01' },
      output: { years: 34, months: 0, days: 0, totalDays: 12418, description: '34 years, 0 months, 0 days' }
    }
  ],
  precision: { years: 0, months: 0, days: 0, totalDays: 0 },
  explainerMdx: 'age-calculator.mdx'
};

// Time Zone Converter
export const timeZoneConverter: CalculatorDef<any, any> = {
  id: 'timezone',
  title: 'Time Zone Converter',
  slug: 'timezone-converter',
  category: 'datetime',
  description: 'Convert time between different time zones.',
  inputs: [
    { id: 'time', label: 'Time', type: 'text', required: true, placeholder: 'HH:MM' },
    { id: 'fromZone', label: 'From Time Zone', type: 'select', options: [
      { value: 'UTC', label: 'UTC' },
      { value: 'EST', label: 'Eastern Standard Time' },
      { value: 'CST', label: 'Central Standard Time' },
      { value: 'MST', label: 'Mountain Standard Time' },
      { value: 'PST', label: 'Pacific Standard Time' },
      { value: 'GMT', label: 'Greenwich Mean Time' },
      { value: 'CET', label: 'Central European Time' },
      { value: 'EET', label: 'Eastern European Time' },
      { value: 'JST', label: 'Japan Standard Time' },
      { value: 'AEST', label: 'Australian Eastern Standard Time' },
      { value: 'IST', label: 'Indian Standard Time' }
    ], required: true },
    { id: 'toZone', label: 'To Time Zone', type: 'select', options: [
      { value: 'UTC', label: 'UTC' },
      { value: 'EST', label: 'Eastern Standard Time' },
      { value: 'CST', label: 'Central Standard Time' },
      { value: 'MST', label: 'Mountain Standard Time' },
      { value: 'PST', label: 'Pacific Standard Time' },
      { value: 'GMT', label: 'Greenwich Mean Time' },
      { value: 'CET', label: 'Central European Time' },
      { value: 'EET', label: 'Eastern European Time' },
      { value: 'JST', label: 'Japan Standard Time' },
      { value: 'AEST', label: 'Australian Eastern Standard Time' },
      { value: 'IST', label: 'Indian Standard Time' }
    ], required: true },
    { id: 'date', label: 'Date', type: 'text', required: true, placeholder: 'YYYY-MM-DD' }
  ],
  defaults: {
    time: '12:00',
    fromZone: 'UTC',
    toZone: 'EST',
    date: '2024-01-01'
  },
  compute: computeTimeZone,
  examples: [
    {
      input: { time: '12:00', fromZone: 'UTC', toZone: 'EST', date: '2024-01-01' },
      output: { originalTime: '12:00', convertedTime: '07:00', fromZone: 'UTC', toZone: 'EST', timeDifference: '-5 hours' }
    }
  ],
  precision: {},
  explainerMdx: 'timezone-converter.mdx'
};

// Amortization Calculator
export const amortizationCalculator: CalculatorDef<any, any> = {
  id: 'amortization',
  title: 'Amortization Calculator',
  slug: 'amortization-calculator',
  category: 'finance',
  description: 'Generate complete amortization schedules for loans with customizable payment frequencies.',
  inputs: [
    { id: 'principal', label: 'Principal Amount', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'rate', label: 'Annual Interest Rate', type: 'number', unit: '%', min: 0.01, step: 0.01, required: true },
    { id: 'term', label: 'Loan Term', type: 'number', unit: 'years', min: 0.1, step: 0.1, required: true },
    { id: 'paymentFrequency', label: 'Payment Frequency', type: 'select', options: [
      { value: '12', label: 'Monthly' },
      { value: '26', label: 'Bi-weekly' },
      { value: '52', label: 'Weekly' },
      { value: '4', label: 'Quarterly' },
      { value: '2', label: 'Semi-annually' },
      { value: '1', label: 'Annually' }
    ], required: true }
  ],
  defaults: {
    principal: 100000,
    rate: 5,
    term: 30,
    paymentFrequency: 12
  },
  compute: computeAmortization,
  examples: [
    {
      input: { principal: 100000, rate: 0.05, term: 30, paymentFrequency: 12 },
      output: { periodicPayment: 536.82, totalPayment: 193255.20, totalInterest: 93255.20, totalPayments: 360, schedule: [] }
    }
  ],
  precision: { periodicPayment: 2, totalPayment: 2, totalInterest: 2 },
  explainerMdx: 'amortization-calculator.mdx'
};

// Present Value Calculator
export const presentValueCalculator: CalculatorDef<any, any> = {
  id: 'present-value',
  title: 'Present Value Calculator',
  slug: 'present-value-calculator',
  category: 'finance',
  description: 'Calculate the present value of a future sum of money considering time value of money.',
  inputs: [
    { id: 'futureValue', label: 'Future Value', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'rate', label: 'Annual Interest Rate', type: 'number', unit: '%', min: 0, step: 0.01, required: true },
    { id: 'periods', label: 'Time Period', type: 'number', unit: 'years', min: 0.1, step: 0.1, required: true },
    { id: 'compoundingFrequency', label: 'Compounding Frequency', type: 'select', options: [
      { value: '1', label: 'Annually' },
      { value: '2', label: 'Semi-annually' },
      { value: '4', label: 'Quarterly' },
      { value: '12', label: 'Monthly' },
      { value: '365', label: 'Daily' }
    ], required: true }
  ],
  defaults: {
    futureValue: 10000,
    rate: 5,
    periods: 5,
    compoundingFrequency: 12
  },
  compute: computePresentValue,
  examples: [
    {
      input: { futureValue: 10000, rate: 0.05, periods: 5, compoundingFrequency: 12 },
      output: { presentValue: 7794.35, futureValue: 10000, rate: 5, periods: 5 }
    }
  ],
  precision: { presentValue: 2 },
  explainerMdx: 'present-value-calculator.mdx'
};

// Future Value Calculator
export const futureValueCalculator: CalculatorDef<any, any> = {
  id: 'future-value',
  title: 'Future Value Calculator',
  slug: 'future-value-calculator',
  category: 'finance',
  description: 'Calculate the future value of a present sum of money with compound interest.',
  inputs: [
    { id: 'presentValue', label: 'Present Value', type: 'number', unit: 'USD', min: 1, required: true },
    { id: 'rate', label: 'Annual Interest Rate', type: 'number', unit: '%', min: 0, step: 0.01, required: true },
    { id: 'periods', label: 'Time Period', type: 'number', unit: 'years', min: 0.1, step: 0.1, required: true },
    { id: 'compoundingFrequency', label: 'Compounding Frequency', type: 'select', options: [
      { value: '1', label: 'Annually' },
      { value: '2', label: 'Semi-annually' },
      { value: '4', label: 'Quarterly' },
      { value: '12', label: 'Monthly' },
      { value: '365', label: 'Daily' }
    ], required: true }
  ],
  defaults: {
    presentValue: 10000,
    rate: 5,
    periods: 5,
    compoundingFrequency: 12
  },
  compute: computeFutureValue,
  examples: [
    {
      input: { presentValue: 10000, rate: 0.05, periods: 5, compoundingFrequency: 12 },
      output: { futureValue: 12833.59, presentValue: 10000, rate: 5, periods: 5 }
    }
  ],
  precision: { futureValue: 2 },
  explainerMdx: 'future-value-calculator.mdx'
};

// Ideal Weight Calculator
export const idealWeightCalculator: CalculatorDef<any, any> = {
  id: 'ideal-weight',
  title: 'Ideal Weight Calculator',
  slug: 'ideal-weight-calculator',
  category: 'health',
  description: 'Calculate ideal body weight based on height, gender, and frame size using the Hamwi formula.',
  inputs: [
    { id: 'height', label: 'Height', type: 'number', unit: 'inches', min: 48, max: 96, required: true },
    { id: 'gender', label: 'Gender', type: 'radio', options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ], required: true },
    { id: 'frame', label: 'Frame Size', type: 'radio', options: [
      { value: 'small', label: 'Small' },
      { value: 'medium', label: 'Medium' },
      { value: 'large', label: 'Large' }
    ], required: true }
  ],
  defaults: {
    height: 70,
    gender: 'male',
    frame: 'medium'
  },
  compute: computeIdealWeight,
  examples: [
    {
      input: { height: 70, gender: 'male', frame: 'medium' },
      output: { idealWeight: 176, idealWeightKg: 80, rangeMin: 158, rangeMax: 194, rangeMinKg: 72, rangeMaxKg: 88, height: 70, gender: 'male', frame: 'medium' }
    }
  ],
  precision: { idealWeight: 0, idealWeightKg: 0, rangeMin: 0, rangeMax: 0, rangeMinKg: 0, rangeMaxKg: 0 },
  explainerMdx: 'ideal-weight-calculator.mdx'
};

// Body Fat Percentage Calculator
export const bodyFatPercentageCalculator: CalculatorDef<any, any> = {
  id: 'body-fat-percentage',
  title: 'Body Fat Percentage Calculator',
  slug: 'body-fat-percentage-calculator',
  category: 'health',
  description: 'Calculate body fat percentage using the US Navy method with waist, hip, and neck measurements.',
  inputs: [
    { id: 'gender', label: 'Gender', type: 'radio', options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ], required: true },
    { id: 'age', label: 'Age', type: 'number', min: 18, max: 100, required: true },
    { id: 'weight', label: 'Weight', type: 'number', unit: 'lbs', min: 50, max: 500, required: true },
    { id: 'height', label: 'Height', type: 'number', unit: 'inches', min: 48, max: 96, required: true },
    { id: 'waist', label: 'Waist', type: 'number', unit: 'inches', min: 20, max: 80, required: true },
    { id: 'hip', label: 'Hip (Women only)', type: 'number', unit: 'inches', min: 20, max: 80, required: false },
    { id: 'neck', label: 'Neck', type: 'number', unit: 'inches', min: 10, max: 25, required: true }
  ],
  defaults: {
    gender: 'male',
    age: 30,
    weight: 180,
    height: 70,
    waist: 32,
    neck: 16
  },
  compute: computeBodyFatPercentage,
  examples: [
    {
      input: { gender: 'male', age: 30, weight: 180, height: 70, waist: 32, neck: 16 },
      output: { bodyFatPercentage: 15.2, bodyFatMass: 27.4, leanBodyMass: 152.6, category: 'Fitness', method: 'US Navy Method (Men)' }
    }
  ],
  precision: { bodyFatPercentage: 1, bodyFatMass: 1, leanBodyMass: 1 },
  explainerMdx: 'body-fat-percentage-calculator.mdx'
};

// Waist-to-Hip Ratio Calculator
export const waistHipRatioCalculator: CalculatorDef<any, any> = {
  id: 'waist-hip-ratio',
  title: 'Waist-to-Hip Ratio Calculator',
  slug: 'waist-hip-ratio-calculator',
  category: 'health',
  description: 'Calculate waist-to-hip ratio to assess health risks and body fat distribution.',
  inputs: [
    { id: 'waist', label: 'Waist', type: 'number', unit: 'inches', min: 20, max: 80, required: true },
    { id: 'hip', label: 'Hip', type: 'number', unit: 'inches', min: 20, max: 80, required: true },
    { id: 'gender', label: 'Gender', type: 'radio', options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ], required: true }
  ],
  defaults: {
    waist: 32,
    hip: 40,
    gender: 'male'
  },
  compute: computeWaistHipRatio,
  examples: [
    {
      input: { waist: 32, hip: 40, gender: 'male' },
      output: { ratio: 0.8, category: 'Low Risk', riskLevel: 'Low', waist: 32, hip: 40 }
    }
  ],
  precision: { ratio: 3 },
  explainerMdx: 'waist-hip-ratio-calculator.mdx'
};

// Permutation Calculator
export const permutationCalculator: CalculatorDef<any, any> = {
  id: 'permutation',
  title: 'Permutation & Combination Calculator',
  slug: 'permutation-calculator',
  category: 'math',
  description: 'Calculate permutations, combinations, and factorials for mathematical problems.',
  inputs: [
    { id: 'operation', label: 'Operation', type: 'select', options: [
      { value: 'permutation', label: 'Permutation P(n,r)' },
      { value: 'combination', label: 'Combination C(n,r)' },
      { value: 'factorial', label: 'Factorial n!' }
    ], required: true },
    { id: 'n', label: 'n', type: 'number', min: 0, max: 100, required: true },
    { id: 'r', label: 'r', type: 'number', min: 0, max: 100, required: true }
  ],
  defaults: {
    operation: 'permutation',
    n: 10,
    r: 3
  },
  compute: computePermutation,
  examples: [
    {
      input: { operation: 'permutation', n: 10, r: 3 },
      output: { result: 720, formula: 'P(10, 3) = 10! / (10 - 3)! = 10! / 7!', operation: 'permutation', n: 10, r: 3 }
    }
  ],
  precision: { result: 0 },
  explainerMdx: 'permutation-calculator.mdx'
};

// Probability Calculator
export const probabilityCalculator: CalculatorDef<any, any> = {
  id: 'probability',
  title: 'Probability Calculator',
  slug: 'probability-calculator',
  category: 'math',
  description: 'Calculate probabilities for simple events, complements, and independent/dependent events.',
  inputs: [
    { id: 'operation', label: 'Operation', type: 'select', options: [
      { value: 'simple', label: 'Simple Probability' },
      { value: 'complement', label: 'Complement Probability' },
      { value: 'independent', label: 'Independent Events' },
      { value: 'dependent', label: 'Dependent Events' }
    ], required: true },
    { id: 'favorable', label: 'Favorable Outcomes', type: 'number', min: 0, required: true },
    { id: 'total', label: 'Total Outcomes', type: 'number', min: 1, required: true },
    { id: 'probability2', label: 'Second Probability', type: 'number', min: 0, max: 1, step: 0.01, required: false }
  ],
  defaults: {
    operation: 'simple',
    favorable: 3,
    total: 6
  },
  compute: computeProbability,
  examples: [
    {
      input: { operation: 'simple', favorable: 3, total: 6 },
      output: { probability: 0.5, percentage: 50, odds: '1:1', operation: 'Simple Probability' }
    }
  ],
  precision: { probability: 4, percentage: 2 },
  explainerMdx: 'probability-calculator.mdx'
};

// Standard Deviation Calculator
export const standardDeviationCalculator: CalculatorDef<any, any> = {
  id: 'standard-deviation',
  title: 'Standard Deviation Calculator',
  slug: 'standard-deviation-calculator',
  category: 'math',
  description: 'Calculate mean, variance, and standard deviation for a set of numbers.',
  inputs: [
    { id: 'numbers', label: 'Numbers (comma-separated)', type: 'text', required: true, placeholder: '1, 2, 3, 4, 5' },
    { id: 'population', label: 'Population or Sample', type: 'radio', options: [
      { value: 'true', label: 'Population' },
      { value: 'false', label: 'Sample' }
    ], required: true }
  ],
  defaults: {
    numbers: '1, 2, 3, 4, 5',
    population: false
  },
  compute: (input: any) => {
    const numbers = input.numbers.split(',').map((n: string) => parseFloat(n.trim())).filter((n: number) => !isNaN(n));
    return computeStandardDeviation({ numbers, population: input.population === 'true' });
  },
  examples: [
    {
      input: { numbers: '1, 2, 3, 4, 5', population: false },
      output: { mean: 3, variance: 2.5, standardDeviation: 1.5811, population: false, count: 5 }
    }
  ],
  precision: { mean: 4, variance: 4, standardDeviation: 4 },
  explainerMdx: 'standard-deviation-calculator.mdx'
};

// Length Converter
export const lengthConverter: CalculatorDef<any, any> = {
  id: 'length-converter',
  title: 'Length Converter',
  slug: 'length-converter',
  category: 'converter',
  description: 'Convert between different length units including metric and imperial measurements.',
  inputs: [
    { id: 'value', label: 'Value', type: 'number', min: 0.001, required: true },
    { id: 'fromUnit', label: 'From Unit', type: 'select', options: [
      { value: 'mm', label: 'Millimeters (mm)' },
      { value: 'cm', label: 'Centimeters (cm)' },
      { value: 'm', label: 'Meters (m)' },
      { value: 'km', label: 'Kilometers (km)' },
      { value: 'in', label: 'Inches (in)' },
      { value: 'ft', label: 'Feet (ft)' },
      { value: 'yd', label: 'Yards (yd)' },
      { value: 'mi', label: 'Miles (mi)' }
    ], required: true },
    { id: 'toUnit', label: 'To Unit', type: 'select', options: [
      { value: 'mm', label: 'Millimeters (mm)' },
      { value: 'cm', label: 'Centimeters (cm)' },
      { value: 'm', label: 'Meters (m)' },
      { value: 'km', label: 'Kilometers (km)' },
      { value: 'in', label: 'Inches (in)' },
      { value: 'ft', label: 'Feet (ft)' },
      { value: 'yd', label: 'Yards (yd)' },
      { value: 'mi', label: 'Miles (mi)' }
    ], required: true }
  ],
  defaults: {
    value: 1,
    fromUnit: 'm',
    toUnit: 'ft'
  },
  compute: computeLength,
  examples: [
    {
      input: { value: 1, fromUnit: 'm', toUnit: 'ft' },
      output: { originalValue: 1, originalUnit: 'm', convertedValue: 3.2808, convertedUnit: 'ft' }
    }
  ],
  precision: { convertedValue: 4 },
  explainerMdx: 'length-converter.mdx'
};

// Currency Converter
export const currencyConverter: CalculatorDef<any, any> = {
  id: 'currency-converter',
  title: 'Currency Converter',
  slug: 'currency-converter',
  category: 'converter',
  description: 'Convert between different currencies using current exchange rates.',
  inputs: [
    { id: 'amount', label: 'Amount', type: 'number', min: 0.01, required: true },
    { id: 'fromCurrency', label: 'From Currency', type: 'select', options: [
      { value: 'USD', label: 'US Dollar (USD)' },
      { value: 'EUR', label: 'Euro (EUR)' },
      { value: 'GBP', label: 'British Pound (GBP)' },
      { value: 'JPY', label: 'Japanese Yen (JPY)' },
      { value: 'CAD', label: 'Canadian Dollar (CAD)' },
      { value: 'AUD', label: 'Australian Dollar (AUD)' },
      { value: 'CHF', label: 'Swiss Franc (CHF)' },
      { value: 'CNY', label: 'Chinese Yuan (CNY)' },
      { value: 'INR', label: 'Indian Rupee (INR)' },
      { value: 'BRL', label: 'Brazilian Real (BRL)' }
    ], required: true },
    { id: 'toCurrency', label: 'To Currency', type: 'select', options: [
      { value: 'USD', label: 'US Dollar (USD)' },
      { value: 'EUR', label: 'Euro (EUR)' },
      { value: 'GBP', label: 'British Pound (GBP)' },
      { value: 'JPY', label: 'Japanese Yen (JPY)' },
      { value: 'CAD', label: 'Canadian Dollar (CAD)' },
      { value: 'AUD', label: 'Australian Dollar (AUD)' },
      { value: 'CHF', label: 'Swiss Franc (CHF)' },
      { value: 'CNY', label: 'Chinese Yuan (CNY)' },
      { value: 'INR', label: 'Indian Rupee (INR)' },
      { value: 'BRL', label: 'Brazilian Real (BRL)' }
    ], required: true }
  ],
  defaults: {
    amount: 100,
    fromCurrency: 'USD',
    toCurrency: 'EUR'
  },
  compute: computeCurrency,
  examples: [
    {
      input: { amount: 100, fromCurrency: 'USD', toCurrency: 'EUR' },
      output: { originalAmount: 100, convertedAmount: 85, fromCurrency: 'USD', toCurrency: 'EUR', exchangeRate: 0.85 }
    }
  ],
  precision: { convertedAmount: 2, exchangeRate: 4 },
  explainerMdx: 'currency-converter.mdx'
};

// Number Base Converter
export const numberBaseConverter: CalculatorDef<any, any> = {
  id: 'number-base-converter',
  title: 'Number Base Converter',
  slug: 'number-base-converter',
  category: 'converter',
  description: 'Convert numbers between different number bases (binary, decimal, hexadecimal, etc.).',
  inputs: [
    { id: 'value', label: 'Value', type: 'text', required: true, placeholder: 'Enter number' },
    { id: 'fromBase', label: 'From Base', type: 'number', min: 2, max: 36, required: true },
    { id: 'toBase', label: 'To Base', type: 'number', min: 2, max: 36, required: true }
  ],
  defaults: {
    value: '255',
    fromBase: 10,
    toBase: 16
  },
  compute: computeNumberBase,
  examples: [
    {
      input: { value: '255', fromBase: 10, toBase: 16 },
      output: { originalValue: '255', convertedValue: 'FF', fromBase: 10, toBase: 16, decimalValue: 255 }
    }
  ],
  precision: { decimalValue: 0 },
  explainerMdx: 'number-base-converter.mdx'
};

// Export all calculators
export const calculators: CalculatorDef<any, any>[] = [
  mortgageCalculator,
  compoundInterestCalculator,
  savingsCalculator,
  loanComparisonCalculator,
  roiCalculator,
  simpleInterestCalculator,
  depreciationCalculator,
  breakEvenCalculator,
  amortizationCalculator,
  presentValueCalculator,
  futureValueCalculator,
  bmiCalculator,
  bmrCalculator,
  bodyFatCalculator,
  calorieCalculator,
  macroCalculator,
  heartRateCalculator,
  idealWeightCalculator,
  bodyFatPercentageCalculator,
  waistHipRatioCalculator,
  percentageChangeCalculator,
  gcdLcmCalculator,
  primeFactorizationCalculator,
  statisticsCalculator,
  areaCalculator,
  volumeCalculator,
  percentageCalculator,
  fractionCalculator,
  scientificCalculator,
  permutationCalculator,
  probabilityCalculator,
  standardDeviationCalculator,
  temperatureConverter,
  dataUnitsConverter,
  weightConverter,
  speedConverter,
  pressureConverter,
  energyConverter,
  concreteCalculator,
  paintCalculator,
  flooringCalculator,
  roofingCalculator,
  deckCalculator,
  dateDiffCalculator,
  timeCalculator,
  ageCalculator,
  timeZoneConverter,
  lengthConverter,
  currencyConverter,
  numberBaseConverter
];

// Helper functions
export function getCalculatorBySlug(slug: string): CalculatorDef<any, any> | undefined {
  return calculators.find(calc => calc.slug === slug);
}

export function getCalculatorsByCategory(category: string): CalculatorDef<any, any>[] {
  return calculators.filter(calc => calc.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(calculators.map(calc => calc.category))];
}

export function searchCalculators(query: string): CalculatorDef<any, any>[] {
  const lowerQuery = query.toLowerCase();
  return calculators.filter(calc => 
    calc.title.toLowerCase().includes(lowerQuery) ||
    calc.description.toLowerCase().includes(lowerQuery) ||
    calc.category.toLowerCase().includes(lowerQuery)
  );
}
