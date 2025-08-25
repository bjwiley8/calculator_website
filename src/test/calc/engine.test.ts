import { describe, it, expect, beforeEach } from 'vitest';
import { CalculatorEngine, createCalculatorEngine } from '@/lib/calc/engine';
import { calculators } from '@/lib/calc/registry';
import { CalculatorDef } from '@/lib/calc/schemas';

describe('CalculatorEngine', () => {
  let engine: CalculatorEngine;

  beforeEach(() => {
    engine = createCalculatorEngine(calculators);
  });

  describe('Initialization', () => {
    it('should create engine with calculators', () => {
      expect(engine).toBeInstanceOf(CalculatorEngine);
      expect(engine.getAllCalculators()).toHaveLength(calculators.length);
    });

    it('should get calculator by ID', () => {
      const calculator = engine.getCalculator('mortgage');
      expect(calculator).toBeDefined();
      expect(calculator?.id).toBe('mortgage');
    });

    it('should return undefined for non-existent calculator', () => {
      const calculator = engine.getCalculator('non-existent');
      expect(calculator).toBeUndefined();
    });
  });

  describe('Input Validation', () => {
    it('should validate required fields', () => {
      const calculator = engine.getCalculator('mortgage')!;
      const validation = engine.validateInput(calculator, {});
      
      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Loan Amount is required');
      expect(validation.errors).toContain('Annual Interest Rate is required');
      expect(validation.errors).toContain('Loan Term is required');
    });

    it('should validate number fields', () => {
      const calculator = engine.getCalculator('mortgage')!;
      const validation = engine.validateInput(calculator, {
        principal: 'invalid',
        apr: 6,
        termMonths: 360
      });
      
      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Loan Amount must be a valid number');
    });

    it('should validate number ranges', () => {
      const calculator = engine.getCalculator('mortgage')!;
      const validation = engine.validateInput(calculator, {
        principal: -1000,
        apr: 6,
        termMonths: 360
      });
      
      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Loan Amount must be at least 1000');
    });

    it('should validate select options', () => {
      const calculator = engine.getCalculator('compound-interest')!;
      const validation = engine.validateInput(calculator, {
        principal: 10000,
        rate: 5,
        time: 10,
        compoundFrequency: 'invalid'
      });
      
      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Compound Frequency must be one of the available options');
    });

    it('should pass validation with valid input', () => {
      const calculator = engine.getCalculator('mortgage')!;
      const validation = engine.validateInput(calculator, {
        principal: 300000,
        apr: 0.06,
        termMonths: 360
      });
      
      expect(validation.isValid).toBe(true);
      expect(validation.errors).toHaveLength(0);
    });
  });

  describe('Computation', () => {
    it('should compute mortgage payment correctly', async () => {
      const result = await engine.compute('mortgage', {
        principal: 300000,
        apr: 0.06,
        termMonths: 360
      });

      expect(result.success).toBe(true);
      expect(result.result).toBeDefined();
      expect(parseFloat(result.result.monthlyPayment)).toBeCloseTo(1798.65, 2);
      expect(result.executionTime).toBeDefined();
    });

    it('should compute BMI correctly', async () => {
      const result = await engine.compute('bmi', {
        weight: 70,
        height: 1.75,
        unitSystem: 'metric'
      });

      expect(result.success).toBe(true);
      expect(result.result.bmi).toBeCloseTo(22.86, 1);
      expect(result.result.category).toBe('Normal Weight');
    });

    it('should handle computation errors', async () => {
      const result = await engine.compute('mortgage', {
        principal: -1000,
        apr: 0.06,
        termMonths: 360
      });

      expect(result.success).toBe(false);
      expect(result.errors).toBeDefined();
      expect(result.errors!.length).toBeGreaterThan(0);
    });

    it('should return error for non-existent calculator', async () => {
      const result = await engine.compute('non-existent', {});
      
      expect(result.success).toBe(false);
      expect(result.errors).toContain('Calculator not found');
    });
  });

  describe('Examples', () => {
    it('should get examples for calculator', () => {
      const examples = engine.getExamples('mortgage');
      expect(examples).toBeDefined();
      expect(examples.length).toBeGreaterThan(0);
    });

    it('should run example correctly', async () => {
      const result = await engine.runExample('mortgage', 0);
      
      expect(result.success).toBe(true);
      expect(result.result).toBeDefined();
    });

    it('should handle invalid example index', async () => {
      const result = await engine.runExample('mortgage', 999);
      
      expect(result.success).toBe(false);
      expect(result.errors).toContain('Example not found');
    });
  });

  describe('Search', () => {
    it('should search calculators by query', () => {
      const results = engine.searchCalculators('mortgage');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].id).toBe('mortgage');
    });

    it('should search by category', () => {
      const results = engine.searchCalculators('finance');
      expect(results.length).toBeGreaterThan(0);
      expect(results.every(calc => calc.category === 'finance')).toBe(true);
    });

    it('should return empty array for no matches', () => {
      const results = engine.searchCalculators('nonexistent');
      expect(results).toHaveLength(0);
    });
  });

  describe('Statistics', () => {
    it('should get calculator statistics', () => {
      const stats = engine.getStatistics();
      
      expect(stats.totalCalculators).toBe(calculators.length);
      expect(stats.categories).toBeDefined();
      expect(stats.averageInputs).toBeGreaterThan(0);
    });
  });

  describe('Calculator Management', () => {
    it('should validate calculator definition', () => {
      const validCalculator: CalculatorDef<any, any> = {
        id: 'test',
        title: 'Test Calculator',
        slug: 'test-calculator',
        category: 'math',
        description: 'A test calculator',
        inputs: [
          { id: 'value', label: 'Value', type: 'number', required: true }
        ],
        defaults: {},
        compute: () => ({ result: 0 })
      };

      const validation = engine.validateCalculator(validCalculator);
      expect(validation.isValid).toBe(true);
    });

    it('should detect invalid calculator definition', () => {
      const invalidCalculator = {
        id: 'test',
        // Missing required fields
      } as any;

      const validation = engine.validateCalculator(invalidCalculator);
      expect(validation.isValid).toBe(false);
      expect(validation.errors.length).toBeGreaterThan(0);
    });

    it('should add new calculator', () => {
      const newCalculator: CalculatorDef<any, any> = {
        id: 'new-calc',
        title: 'New Calculator',
        slug: 'new-calculator',
        category: 'math',
        description: 'A new calculator',
        inputs: [
          { id: 'value', label: 'Value', type: 'number', required: true }
        ],
        defaults: {},
        compute: () => ({ result: 0 })
      };

      const result = engine.addCalculator(newCalculator);
      expect(result.success).toBe(true);
      
      const addedCalculator = engine.getCalculator('new-calc');
      expect(addedCalculator).toBeDefined();
    });

    it('should prevent adding duplicate calculator', () => {
      const duplicateCalculator: CalculatorDef<any, any> = {
        id: 'mortgage', // Already exists
        title: 'Duplicate Calculator',
        slug: 'duplicate-calculator',
        category: 'finance',
        description: 'A duplicate calculator',
        inputs: [
          { id: 'value', label: 'Value', type: 'number', required: true }
        ],
        defaults: {},
        compute: () => ({ result: 0 })
      };

      const result = engine.addCalculator(duplicateCalculator);
      expect(result.success).toBe(false);
      expect(result.errors).toContain("Calculator with ID 'mortgage' already exists");
    });

    it('should remove calculator', () => {
      const result = engine.removeCalculator('mortgage');
      expect(result).toBe(true);
      
      const removedCalculator = engine.getCalculator('mortgage');
      expect(removedCalculator).toBeUndefined();
    });

    it('should update calculator', () => {
      const calculator = engine.getCalculator('mortgage')!;
      const updatedCalculator = {
        ...calculator,
        title: 'Updated Mortgage Calculator'
      };

      const result = engine.updateCalculator(updatedCalculator);
      expect(result.success).toBe(true);
      
      const updated = engine.getCalculator('mortgage');
      expect(updated?.title).toBe('Updated Mortgage Calculator');
    });
  });
});
