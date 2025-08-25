'use client';

import React from 'react';

interface CalculatorResultsProps {
  results: any;
  calculator: any;
  isLoading?: boolean;
  error?: string | null;
}

export function CalculatorResults({ results, calculator, isLoading = false, error = null }: CalculatorResultsProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Calculation Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!results) {
    return null;
  }

  const renderValue = (key: string, value: any) => {
    if (typeof value === 'number') {
      // Format based on calculator precision settings
      const precision = calculator.precision?.[key];
      if (precision !== undefined) {
        return value.toFixed(precision);
      }
      return value.toString();
    }
    
    if (Array.isArray(value)) {
      return (
        <div className="mt-2">
          <h4 className="text-sm font-medium text-gray-700 mb-2 capitalize">
            {key.replace(/([A-Z])/g, ' $1').trim()}
          </h4>
          <div className="max-h-64 overflow-y-auto">
            {value.map((item, index) => (
              <div key={index} className="text-sm text-gray-600 mb-1">
                {typeof item === 'object' ? JSON.stringify(item) : item}
              </div>
            ))}
          </div>
        </div>
      );
    }
    
    if (typeof value === 'object' && value !== null) {
      return (
        <div className="mt-2">
          <h4 className="text-sm font-medium text-gray-700 mb-2 capitalize">
            {key.replace(/([A-Z])/g, ' $1').trim()}
          </h4>
          <div className="bg-gray-50 rounded p-3">
            {Object.entries(value).map(([subKey, subValue]) => (
              <div key={subKey} className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 capitalize">
                  {subKey.replace(/([A-Z])/g, ' $1').trim()}:
                </span>
                <span className="font-medium">{renderValue(subKey, subValue)}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    
    return value?.toString() || '';
  };

  const renderSchedule = (schedule: any[]) => {
    if (!Array.isArray(schedule) || schedule.length === 0) return null;

    return (
      <div className="mt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Amortization Schedule</h4>
        <div className="max-h-64 overflow-y-auto border rounded">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {Object.keys(schedule[0]).map(key => (
                  <th key={key} className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {schedule.slice(0, 12).map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  {Object.values(row).map((value, valueIndex) => (
                    <td key={valueIndex} className="px-3 py-2 text-sm text-gray-900">
                      {typeof value === 'number' ? value.toFixed(2) : value}
                    </td>
                  ))}
                </tr>
              ))}
              {schedule.length > 12 && (
                <tr>
                  <td colSpan={Object.keys(schedule[0]).length} className="px-3 py-2 text-sm text-gray-500 text-center">
                    ... and {schedule.length - 12} more payments
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Results</h3>
      
      <div className="space-y-4">
        {Object.entries(results).map(([key, value]) => {
          // Skip schedule as it's handled separately
          if (key === 'schedule') return null;
          
          return (
            <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <span className="text-sm font-medium text-gray-700 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}:
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {renderValue(key, value)}
              </span>
            </div>
          );
        })}
        
        {results.schedule && renderSchedule(results.schedule)}
      </div>
    </div>
  );
}
