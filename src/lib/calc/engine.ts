import { CalculatorDef, InputField } from './schemas';
import { formatNumber } from './format';

/**
 * Core calculator engine for OpenCalc Pro
 * Handles computation, validation, and error handling
 */
export class CalculatorEngine {
  private calculators: Map<string, CalculatorDef<any, any>>;

  constructor(calculators: CalculatorDef<any, any>[]) {
    this.calculators = new Map();
    calculators.forEach(calc => {
      this.calculators.set(calc.id, calc);
    });
  }

  /**
   * Get a calculator by ID
   */
  getCalculator(id: string): CalculatorDef<any, any> | undefined {
    return this.calculators.get(id);
  }

  /**
   * Get all calculators
   */
  getAllCalculators(): CalculatorDef<any, any>[] {
    return Array.from(this.calculators.values());
  }

  /**
   * Get calculators by category
   */
  getCalculatorsByCategory(category: string): CalculatorDef<any, any>[] {
    return this.getAllCalculators().filter(calc => calc.category === category);
  }

  /**
   * Validate input data against calculator schema
   */
  validateInput(calculator: CalculatorDef<any, any>, input: Record<string, any>): {
    isValid: boolean;
    errors: string[];
    validatedInput: Record<string, any>;
  } {
    const errors: string[] = [];
    const validatedInput: Record<string, any> = {};

    // Validate each input field
    for (const field of calculator.inputs) {
      const value = input[field.id];
      
      // Check if required field is missing
      if (field.required && (value === undefined || value === null || value === '')) {
        errors.push(`${field.label} is required`);
        continue;
      }

      // Skip validation for optional empty fields
      if (!field.required && (value === undefined || value === null || value === '')) {
        continue;
      }

      // Type-specific validation
      switch (field.type) {
        case 'number':
          const numValue = parseFloat(value);
          if (isNaN(numValue)) {
            errors.push(`${field.label} must be a valid number`);
            continue;
          }
          
          if (field.min !== undefined && numValue < field.min) {
            errors.push(`${field.label} must be at least ${field.min}`);
          }
          
          if (field.max !== undefined && numValue > field.max) {
            errors.push(`${field.label} must be at most ${field.max}`);
          }
          
          validatedInput[field.id] = numValue;
          break;

        case 'select':
          if (!field.options.some(option => option.value === value)) {
            errors.push(`${field.label} must be one of the available options`);
            continue;
          }
          validatedInput[field.id] = value;
          break;

        case 'radio':
          if (!field.options.some(option => option.value === value)) {
            errors.push(`${field.label} must be one of the available options`);
            continue;
          }
          validatedInput[field.id] = value;
          break;

        case 'text':
          if (typeof value !== 'string') {
            errors.push(`${field.label} must be text`);
            continue;
          }
          validatedInput[field.id] = value.trim();
          break;

        default:
          errors.push(`Unknown input type: ${field.type}`);
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      validatedInput
    };
  }

  /**
   * Compute results for a calculator
   */
  async compute(
    calculatorId: string, 
    input: Record<string, any>
  ): Promise<{
    success: boolean;
    result?: any;
    errors?: string[];
    executionTime?: number;
  }> {
    const calculator = this.getCalculator(calculatorId);
    if (!calculator) {
      return {
        success: false,
        errors: ['Calculator not found']
      };
    }

    // Validate input
    const validation = this.validateInput(calculator, input);
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }

    // Merge with defaults
    const fullInput = { ...calculator.defaults, ...validation.validatedInput };

    try {
      const startTime = performance.now();
      
      // Execute computation
      const result = await this.executeComputation(calculator, fullInput);
      
      const endTime = performance.now();
      const executionTime = endTime - startTime;

      // Format results
      const formattedResult = this.formatResults(calculator, result);

      return {
        success: true,
        result: formattedResult,
        executionTime
      };
    } catch (error) {
      return {
        success: false,
        errors: [error instanceof Error ? error.message : 'Computation failed']
      };
    }
  }

  /**
   * Execute the computation function
   */
  private async executeComputation(
    calculator: CalculatorDef<any, any>, 
    input: Record<string, any>
  ): Promise<any> {
    const result = calculator.compute(input);
    
    // Handle both synchronous and asynchronous results
    if (result instanceof Promise) {
      return await result;
    }
    
    return result;
  }

  /**
   * Format results according to calculator precision settings
   */
  private formatResults(calculator: CalculatorDef<any, any>, result: any): any {
    if (!calculator.precision || typeof result !== 'object') {
      return result;
    }

    const formattedResult = { ...result };

    for (const [key, precision] of Object.entries(calculator.precision)) {
      if (formattedResult[key] !== undefined && typeof formattedResult[key] === 'number') {
        formattedResult[key] = formatNumber(formattedResult[key], { precision });
      }
    }

    return formattedResult;
  }

  /**
   * Get example inputs for a calculator
   */
  getExamples(calculatorId: string): Array<{ input: any; output: any }> {
    const calculator = this.getCalculator(calculatorId);
    return calculator?.examples || [];
  }

  /**
   * Run a specific example
   */
  async runExample(
    calculatorId: string, 
    exampleIndex: number = 0
  ): Promise<{
    success: boolean;
    result?: any;
    errors?: string[];
  }> {
    const calculator = this.getCalculator(calculatorId);
    if (!calculator) {
      return {
        success: false,
        errors: ['Calculator not found']
      };
    }

    const examples = calculator.examples;
    if (exampleIndex >= examples.length) {
      return {
        success: false,
        errors: ['Example not found']
      };
    }

    const example = examples[exampleIndex];
    return await this.compute(calculatorId, example.input);
  }

  /**
   * Search calculators by query
   */
  searchCalculators(query: string): CalculatorDef<any, any>[] {
    const lowerQuery = query.toLowerCase();
    return this.getAllCalculators().filter(calc => 
      calc.title.toLowerCase().includes(lowerQuery) ||
      calc.description.toLowerCase().includes(lowerQuery) ||
      calc.category.toLowerCase().includes(lowerQuery) ||
      calc.id.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Get calculator statistics
   */
  getStatistics(): {
    totalCalculators: number;
    categories: Record<string, number>;
    averageInputs: number;
  } {
    const calculators = this.getAllCalculators();
    const categories: Record<string, number> = {};
    
    let totalInputs = 0;
    
    calculators.forEach(calc => {
      categories[calc.category] = (categories[calc.category] || 0) + 1;
      totalInputs += calc.inputs.length;
    });

    return {
      totalCalculators: calculators.length,
      categories,
      averageInputs: Math.round(totalInputs / calculators.length)
    };
  }

  /**
   * Validate calculator definition
   */
  validateCalculator(calculator: CalculatorDef<any, any>): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    // Check required fields
    if (!calculator.id) errors.push('Calculator ID is required');
    if (!calculator.title) errors.push('Calculator title is required');
    if (!calculator.slug) errors.push('Calculator slug is required');
    if (!calculator.category) errors.push('Calculator category is required');
    if (!calculator.description) errors.push('Calculator description is required');
    if (!calculator.compute) errors.push('Calculator compute function is required');

    // Validate inputs
    if (!Array.isArray(calculator.inputs)) {
      errors.push('Calculator inputs must be an array');
    } else {
      calculator.inputs.forEach((input, index) => {
        if (!input.id) errors.push(`Input ${index}: ID is required`);
        if (!input.label) errors.push(`Input ${index}: Label is required`);
        if (!input.type) errors.push(`Input ${index}: Type is required`);
        
        // Validate input types
        switch (input.type) {
          case 'select':
          case 'radio':
            if (!input.options || !Array.isArray(input.options)) {
              errors.push(`Input ${index}: Options array is required for ${input.type} type`);
            }
            break;
        }
      });
    }

    // Validate examples
    if (calculator.examples && Array.isArray(calculator.examples)) {
      calculator.examples.forEach((example, index) => {
        if (!example.input) errors.push(`Example ${index}: Input is required`);
        if (!example.output) errors.push(`Example ${index}: Output is required`);
      });
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Add a new calculator
   */
  addCalculator(calculator: CalculatorDef<any, any>): {
    success: boolean;
    errors?: string[];
  } {
    const validation = this.validateCalculator(calculator);
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }

    if (this.calculators.has(calculator.id)) {
      return {
        success: false,
        errors: [`Calculator with ID '${calculator.id}' already exists`]
      };
    }

    this.calculators.set(calculator.id, calculator);
    return { success: true };
  }

  /**
   * Remove a calculator
   */
  removeCalculator(calculatorId: string): boolean {
    return this.calculators.delete(calculatorId);
  }

  /**
   * Update a calculator
   */
  updateCalculator(calculator: CalculatorDef<any, any>): {
    success: boolean;
    errors?: string[];
  } {
    const validation = this.validateCalculator(calculator);
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }

    if (!this.calculators.has(calculator.id)) {
      return {
        success: false,
        errors: [`Calculator with ID '${calculator.id}' not found`]
      };
    }

    this.calculators.set(calculator.id, calculator);
    return { success: true };
  }
}

/**
 * Create a calculator engine instance
 */
export function createCalculatorEngine(calculators: CalculatorDef<any, any>[]): CalculatorEngine {
  return new CalculatorEngine(calculators);
}
