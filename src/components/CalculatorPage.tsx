'use client';

import React, { useState } from 'react';
import { CalculatorDef } from '@/lib/calc/schemas';
import { CalculatorForm } from './CalculatorForm';
import { CalculatorResults } from './CalculatorResults';
import { computeMortgage } from '@/lib/calc/finance/mortgage';
import { computeCompoundInterest } from '@/lib/calc/finance/compound-interest';
import { computeSavings } from '@/lib/calc/finance/savings';
import { computeBMI } from '@/lib/calc/health/bmi';
import { computeBMR } from '@/lib/calc/health/bmr-tdee';
import { computeBodyFat } from '@/lib/calc/health/bodyfat-navy';
import { computePercentageChange } from '@/lib/calc/math/percentage-change';
import { computeGCDLCM } from '@/lib/calc/math/gcd-lcm';
import { computePrimeFactorization } from '@/lib/calc/math/prime-factorization';
import { computeTemperature } from '@/lib/calc/converter/temperature';
import { computeDataUnits } from '@/lib/calc/converter/data-units';
import { computeConcrete } from '@/lib/calc/construction/concrete';
import { computePaint } from '@/lib/calc/construction/paint';
import { computeDateDiff } from '@/lib/calc/datetime/date-diff';
import { MortgageInput, CompoundInterestInput, SavingsInput, BMIInput, BMRInput, BodyFatInput, PercentageChangeInput, GCDLCMInput, PrimeFactorizationInput, TemperatureInput, DataUnitsInput, ConcreteInput, PaintInput, DateDiffInput } from '@/lib/calc/schemas';

interface CalculatorPageProps {
  calculator: Omit<CalculatorDef<any, any>, 'compute'>;
}

export function CalculatorPage({ calculator }: CalculatorPageProps) {
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (input: Record<string, any>) => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      let result;
      
      // Call the appropriate compute function based on calculator ID
      switch (calculator.id) {
        case 'mortgage':
          result = computeMortgage(input as MortgageInput);
          break;
        case 'compound-interest':
          result = computeCompoundInterest(input as CompoundInterestInput);
          break;
        case 'savings':
          result = computeSavings(input as SavingsInput);
          break;
        case 'bmi':
          result = computeBMI(input as BMIInput);
          break;
        case 'bmr-tdee':
          result = computeBMR(input as BMRInput);
          break;
        case 'bodyfat-navy':
          result = computeBodyFat(input as BodyFatInput);
          break;
        case 'percentage-change':
          result = computePercentageChange(input as PercentageChangeInput);
          break;
        case 'gcd-lcm':
          result = computeGCDLCM(input as GCDLCMInput);
          break;
        case 'prime-factorization':
          result = computePrimeFactorization(input as PrimeFactorizationInput);
          break;
        case 'temperature':
          result = computeTemperature(input as TemperatureInput);
          break;
        case 'data-units':
          result = computeDataUnits(input as DataUnitsInput);
          break;
        case 'concrete':
          result = computeConcrete(input as ConcreteInput);
          break;
        case 'paint':
          result = computePaint(input as PaintInput);
          break;
        case 'date-diff':
          result = computeDateDiff(input as DateDiffInput);
          break;
        default:
          throw new Error(`Calculator ${calculator.id} not implemented in client`);
      }
      
      setResults(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{calculator.title}</h1>
        <p className="text-gray-600">{calculator.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Input Values</h2>
          <CalculatorForm 
            calculator={calculator} 
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />
        </div>

        {/* Results */}
        <div>
          <CalculatorResults 
            results={results}
            calculator={calculator as any}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>

      {/* Examples Section */}
      {calculator.examples && calculator.examples.length > 0 && (
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {calculator.examples.map((example, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Example {index + 1}</h3>
                <div className="space-y-2 text-sm">
                  {Object.entries(example.input).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </span>
                      <span className="font-medium">{String(value)}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => handleCalculate(example.input)}
                  className="mt-3 w-full bg-gray-100 text-gray-700 py-2 px-3 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 text-sm"
                >
                  Try This Example
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
