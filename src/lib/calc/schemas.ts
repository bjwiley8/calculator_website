export type InputField =
  | { id: string; label: string; type: "number"; unit?: string; min?: number; max?: number; step?: number; required?: boolean }
  | { id: string; label: string; type: "select"; options: {value:string; label:string}[]; required?: boolean }
  | { id: string; label: string; type: "radio"; options: {value:string; label:string}[]; required?: boolean }
  | { id: string; label: string; type: "text"; required?: boolean };

export type CalculatorDef<I extends Record<string, any>, O extends Record<string, any>> = {
  id: string; 
  title: string; 
  slug: string; 
  category: "math"|"finance"|"health"|"converter"|"construction"|"datetime"|"other";
  description: string; // original
  inputs: InputField[];
  defaults: Partial<I>;
  compute: (input: I) => O;          // pure, deterministic
  examples: {input: I; output: O}[]; // for tests & docs
  units?: string[];                   // optional related units
  precision?: Record<keyof O, number>;
  explainerMdx?: string;              // mdx filename in /content/explainers
  seo?: { metaDescription?: string; faq?: {q:string;a:string;}[] };
};

// Common input/output types
export interface MortgageInput {
  principal: number;
  apr: number;
  termMonths: number;
  tax?: number;
  insurance?: number;
  pmi?: number;
}

export interface MortgageOutput {
  monthlyPayment: number;
  monthlyPrincipalAndInterest: number;
  monthlyTax: number;
  monthlyInsurance: number;
  monthlyPMI: number;
  totalPayment: number;
  totalInterest: number;
  schedule: Array<{
    paymentNumber: number;
    payment: number;
    principal: number;
    interest: number;
    remainingBalance: number;
  }>;
}

export interface CompoundInterestInput {
  principal: number;
  rate: number;
  time: number;
  compoundFrequency: number; // 1=annually, 12=monthly, etc.
}

export interface CompoundInterestOutput {
  finalAmount: number;
  interestEarned: number;
  effectiveRate: number;
}

export interface SavingsInput {
  deposit: number;
  rate: number;
  time: number;
  compoundFrequency: number;
  depositType: "end" | "start"; // end of period or start of period
}

export interface SavingsOutput {
  finalAmount: number;
  totalDeposits: number;
  interestEarned: number;
}

export interface BMIInput {
  weight: number;
  height: number;
  unitSystem: "metric" | "imperial";
}

export interface BMIOutput {
  bmi: number;
  category: string;
  categoryDescription: string;
}

export interface BMRInput {
  weight: number;
  height: number;
  age: number;
  gender: "male" | "female";
  activityLevel: number;
  unitSystem: "metric" | "imperial";
}

export interface BMROutput {
  bmr: number;
  tdee: number;
  activityMultiplier: number;
}

export interface BodyFatInput {
  height: number;
  neck: number;
  waist: number;
  gender: "male" | "female";
  unitSystem: "metric" | "imperial";
}

export interface BodyFatOutput {
  bodyFatPercentage: number;
  category: string;
}

export interface PercentageChangeInput {
  oldValue: number;
  newValue: number;
}

export interface PercentageChangeOutput {
  change: number;
  percentageChange: number;
  isIncrease: boolean;
}

export interface GCDLCMInput {
  numbers: number[];
}

export interface GCDLCMOutput {
  gcd: number;
  lcm: number;
}

export interface PrimeFactorizationInput {
  number: number;
}

export interface PrimeFactorizationOutput {
  factors: Array<{prime: number; exponent: number}>;
  factorization: string;
}

export interface TemperatureInput {
  temperature: number;
  fromUnit: "celsius" | "fahrenheit" | "kelvin";
  toUnit: "celsius" | "fahrenheit" | "kelvin";
}

export interface TemperatureOutput {
  result: number;
  formula: string;
}

export interface DataUnitsInput {
  value: number;
  fromUnit: string;
  toUnit: string;
}

export interface DataUnitsOutput {
  result: number;
  conversionType: "SI" | "IEC";
}

export interface ConcreteInput {
  length: number;
  width: number;
  thickness: number;
  unitSystem: "metric" | "imperial";
}

export interface ConcreteOutput {
  volume: number;
  volumeUnit: string;
  weight: number;
  weightUnit: string;
}

export interface PaintInput {
  length: number;
  width: number;
  height: number;
  doors: number;
  windows: number;
  coats: number;
  coverage: number;
  unitSystem: "metric" | "imperial";
}

export interface PaintOutput {
  wallArea: number;
  netArea: number;
  paintNeeded: number;
  paintUnit: string;
}

export interface DateDiffInput {
  startDate: string;
  endDate: string;
}

export interface DateDiffOutput {
  days: number;
  months: number;
  years: number;
  businessDays: number;
}

// Loan Comparison Calculator
export interface LoanComparisonInput {
  loans: Array<{
    id: string;
    principal: number;
    apr: number;
    termMonths: number;
  }>;
}

export interface LoanComparisonOutput {
  comparisons: Array<{
    id: string;
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    effectiveRate: number;
  }>;
  bestByTotalPayment: {
    id: string;
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    effectiveRate: number;
  };
  bestByMonthlyPayment: {
    id: string;
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    effectiveRate: number;
  };
  bestByTotalInterest: {
    id: string;
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    effectiveRate: number;
  };
  summary: {
    totalPayments: number[];
    totalInterests: number[];
    monthlyPayments: number[];
  };
}

// ROI Calculator
export interface ROIInput {
  initialInvestment: number;
  finalValue: number;
  timePeriod: number;
}

export interface ROIOutput {
  totalReturn: number;
  roi: number;
  annualizedROI: number;
  profitMargin: number;
  timePeriod: number;
}

// Simple Interest Calculator
export interface SimpleInterestInput {
  principal: number;
  rate: number;
  time: number;
}

export interface SimpleInterestOutput {
  interest: number;
  totalAmount: number;
  principal: number;
}

// Depreciation Calculator
export interface DepreciationInput {
  initialValue: number;
  salvageValue: number;
  usefulLife: number;
  method: 'straight-line' | 'declining-balance' | 'sum-of-years';
}

export interface DepreciationOutput {
  annualDepreciation: number;
  totalDepreciation: number;
  bookValue: number;
  depreciationSchedule: Array<{
    year: number;
    depreciation: number;
    bookValue: number;
  }>;
}

// Break-Even Calculator
export interface BreakEvenInput {
  fixedCosts: number;
  variableCosts: number;
  sellingPrice: number;
}

export interface BreakEvenOutput {
  breakEvenUnits: number;
  breakEvenRevenue: number;
  contributionMargin: number;
  contributionMarginRatio: number;
}

// Statistics Calculator
export interface StatisticsInput {
  numbers: number[];
}

export interface StatisticsOutput {
  count: number;
  sum: number;
  mean: number;
  median: number;
  mode: number[];
  min: number;
  max: number;
  range: number;
  variance: number;
  standardDeviation: number;
  sortedNumbers: number[];
}

// Area Calculator
export interface AreaInput {
  shape: 'rectangle' | 'circle' | 'triangle' | 'square';
  width?: number;
  height?: number;
  radius?: number;
  base?: number;
  side?: number;
}

export interface AreaOutput {
  area: number;
  perimeter?: number;
  shape: string;
}

// Volume Calculator
export interface VolumeInput {
  shape: 'cube' | 'sphere' | 'cylinder' | 'cone' | 'rectangular-prism';
  length?: number;
  width?: number;
  height?: number;
  radius?: number;
  side?: number;
}

export interface VolumeOutput {
  volume: number;
  surfaceArea?: number;
  shape: string;
}

// Calorie Calculator
export interface CalorieInput {
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'lightly' | 'moderately' | 'very' | 'extremely';
  goal: 'lose' | 'maintain' | 'gain';
}

export interface CalorieOutput {
  bmr: number;
  tdee: number;
  dailyCalories: number;
  goal: string;
  activityLevel: string;
}

// Macro Calculator
export interface MacroInput {
  calories: number;
  goal: 'lose' | 'maintain' | 'gain';
  activityLevel: string;
  weight: number;
}

export interface MacroOutput {
  protein: number;
  carbs: number;
  fat: number;
  proteinCalories: number;
  carbCalories: number;
  fatCalories: number;
}

// Heart Rate Calculator
export interface HeartRateInput {
  age: number;
  restingHeartRate: number;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
}

export interface HeartRateOutput {
  maxHeartRate: number;
  restingHeartRate: number;
  targetZones: {
    zone1: { min: number; max: number; description: string };
    zone2: { min: number; max: number; description: string };
    zone3: { min: number; max: number; description: string };
    zone4: { min: number; max: number; description: string };
    zone5: { min: number; max: number; description: string };
  };
}

// Weight Converter
export interface WeightInput {
  value: number;
  fromUnit: 'mg' | 'g' | 'kg' | 'lb' | 'oz' | 'ton';
  toUnit: 'mg' | 'g' | 'kg' | 'lb' | 'oz' | 'ton';
}

export interface WeightOutput {
  originalValue: number;
  originalUnit: string;
  convertedValue: number;
  convertedUnit: string;
}

// Speed Converter
export interface SpeedInput {
  value: number;
  fromUnit: 'mps' | 'kph' | 'mph' | 'knots' | 'fps';
  toUnit: 'mps' | 'kph' | 'mph' | 'knots' | 'fps';
}

export interface SpeedOutput {
  originalValue: number;
  originalUnit: string;
  convertedValue: number;
  convertedUnit: string;
}

// Pressure Converter
export interface PressureInput {
  value: number;
  fromUnit: 'pa' | 'kpa' | 'mpa' | 'bar' | 'atm' | 'psi';
  toUnit: 'pa' | 'kpa' | 'mpa' | 'bar' | 'atm' | 'psi';
}

export interface PressureOutput {
  originalValue: number;
  originalUnit: string;
  convertedValue: number;
  convertedUnit: string;
}

// Energy Converter
export interface EnergyInput {
  value: number;
  fromUnit: 'j' | 'kj' | 'cal' | 'kcal' | 'wh' | 'kwh';
  toUnit: 'j' | 'kj' | 'cal' | 'kcal' | 'wh' | 'kwh';
}

export interface EnergyOutput {
  originalValue: number;
  originalUnit: string;
  convertedValue: number;
  convertedUnit: string;
}

// Flooring Calculator
export interface FlooringInput {
  length: number;
  width: number;
  wastePercentage: number;
  unitCost: number;
}

export interface FlooringOutput {
  area: number;
  wasteArea: number;
  totalArea: number;
  totalCost: number;
  wastePercentage: number;
}

// Roofing Calculator
export interface RoofingInput {
  length: number;
  width: number;
  pitch: number;
  wastePercentage: number;
  unitCost: number;
}

export interface RoofingOutput {
  area: number;
  roofArea: number;
  wasteArea: number;
  totalArea: number;
  totalCost: number;
  pitch: number;
}

// Deck Calculator
export interface DeckInput {
  length: number;
  width: number;
  joistSpacing: number;
  boardWidth: number;
  unitCost: number;
}

export interface DeckOutput {
  area: number;
  joistsNeeded: number;
  boardsNeeded: number;
  totalCost: number;
  joistSpacing: number;
}

// Percentage Calculator
export interface PercentageInput {
  operation: 'percentage-of' | 'percentage-change' | 'increase-by-percentage' | 'decrease-by-percentage' | 'percentage-difference';
  value1: number;
  value2: number;
}

export interface PercentageOutput {
  result: number;
  description: string;
  operation: string;
  value1: number;
  value2: number;
}

// Fraction Calculator
export interface FractionInput {
  operation: 'add' | 'subtract' | 'multiply' | 'divide' | 'simplify';
  numerator1: number;
  denominator1: number;
  numerator2?: number;
  denominator2?: number;
}

export interface FractionOutput {
  result: string;
  decimal: number;
  percentage: number;
  operation: string;
}

// Scientific Calculator
export interface ScientificInput {
  operation: 'sin' | 'cos' | 'tan' | 'log' | 'ln' | 'sqrt' | 'power';
  value: number;
  base?: number;
  exponent?: number;
}

export interface ScientificOutput {
  result: number;
  operation: string;
  input: number;
}

// Time Calculator
export interface TimeInput {
  operation: 'add' | 'subtract' | 'add-days';
  time1: string;
  time2?: string;
  days?: number;
}

export interface TimeOutput {
  result: string;
  resultDays: number;
  description: string;
  operation: string;
}

// Age Calculator
export interface AgeInput {
  birthDate: string;
  targetDate?: string;
}

export interface AgeOutput {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  description: string;
}

// Time Zone Converter
export interface TimeZoneInput {
  time: string;
  fromZone: string;
  toZone: string;
  date: string;
}

export interface TimeZoneOutput {
  originalTime: string;
  convertedTime: string;
  fromZone: string;
  toZone: string;
  timeDifference: string;
}

// Amortization Calculator
export interface AmortizationInput {
  principal: number;
  rate: number;
  term: number;
  paymentFrequency: number;
}

export interface AmortizationOutput {
  periodicPayment: number;
  totalPayment: number;
  totalInterest: number;
  totalPayments: number;
  schedule: Array<{
    paymentNumber: number;
    payment: number;
    principal: number;
    interest: number;
    remainingBalance: number;
  }>;
}

// Present Value Calculator
export interface PresentValueInput {
  futureValue: number;
  rate: number;
  periods: number;
  compoundingFrequency: number;
}

export interface PresentValueOutput {
  presentValue: number;
  futureValue: number;
  rate: number;
  periods: number;
}

// Future Value Calculator
export interface FutureValueInput {
  presentValue: number;
  rate: number;
  periods: number;
  compoundingFrequency: number;
}

export interface FutureValueOutput {
  futureValue: number;
  presentValue: number;
  rate: number;
  periods: number;
}

// Ideal Weight Calculator
export interface IdealWeightInput {
  height: number;
  gender: 'male' | 'female';
  frame: 'small' | 'medium' | 'large';
}

export interface IdealWeightOutput {
  idealWeight: number;
  idealWeightKg: number;
  rangeMin: number;
  rangeMax: number;
  rangeMinKg: number;
  rangeMaxKg: number;
  height: number;
  gender: string;
  frame: string;
}

// Body Fat Percentage Calculator
export interface BodyFatInput {
  gender: 'male' | 'female';
  age: number;
  weight: number;
  height: number;
  waist: number;
  hip?: number;
  neck: number;
}

export interface BodyFatOutput {
  bodyFatPercentage: number;
  bodyFatMass: number;
  leanBodyMass: number;
  category: string;
  method: string;
}

// Waist-to-Hip Ratio Calculator
export interface WaistHipInput {
  waist: number;
  hip: number;
  gender: 'male' | 'female';
}

export interface WaistHipOutput {
  ratio: number;
  category: string;
  riskLevel: string;
  waist: number;
  hip: number;
}

// Permutation Calculator
export interface PermutationInput {
  n: number;
  r: number;
  operation: 'permutation' | 'combination' | 'factorial';
}

export interface PermutationOutput {
  result: number;
  formula: string;
  operation: string;
  n: number;
  r: number;
}

// Probability Calculator
export interface ProbabilityInput {
  favorable: number;
  total: number;
  operation: 'simple' | 'complement' | 'independent' | 'dependent';
  probability2?: number;
}

export interface ProbabilityOutput {
  probability: number;
  percentage: number;
  odds: string;
  operation: string;
}

// Standard Deviation Calculator
export interface StandardDeviationInput {
  numbers: number[];
  population: boolean;
}

export interface StandardDeviationOutput {
  mean: number;
  variance: number;
  standardDeviation: number;
  population: boolean;
  count: number;
}

// Length Converter
export interface LengthInput {
  value: number;
  fromUnit: 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'yd' | 'mi';
  toUnit: 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'yd' | 'mi';
}

export interface LengthOutput {
  originalValue: number;
  originalUnit: string;
  convertedValue: number;
  convertedUnit: string;
}

// Currency Converter
export interface CurrencyInput {
  amount: number;
  fromCurrency: string;
  toCurrency: string;
}

export interface CurrencyOutput {
  originalAmount: number;
  convertedAmount: number;
  fromCurrency: string;
  toCurrency: string;
  exchangeRate: number;
}

// Number Base Converter
export interface NumberBaseInput {
  value: string;
  fromBase: number;
  toBase: number;
}

export interface NumberBaseOutput {
  originalValue: string;
  convertedValue: string;
  fromBase: number;
  toBase: number;
  decimalValue: number;
}
