import { describe, it, expect } from 'vitest';
import { computeMortgage } from '@/lib/calc/finance/mortgage';

describe('Mortgage Calculator', () => {
  describe('Basic Calculations', () => {
    it('should calculate monthly payment correctly', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      expect(result.monthlyPayment).toBeCloseTo(1798.65, 2);
      expect(result.totalPayment).toBeCloseTo(647514, -1);
      expect(result.totalInterest).toBeCloseTo(347514, -1);
    });

    it('should calculate with property tax', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 3000, // $3000/year = $250/month
        insurance: 0,
        pmi: 0
      });

      expect(result.monthlyPayment).toBeCloseTo(2048.65, 2); // 1798.65 + 250
      expect(result.monthlyTax).toBe(250);
    });

    it('should calculate with insurance', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 0,
        insurance: 1200, // $1200/year = $100/month
        pmi: 0
      });

      expect(result.monthlyPayment).toBeCloseTo(1898.65, 2); // 1798.65 + 100
      expect(result.monthlyInsurance).toBe(100);
    });

    it('should calculate with PMI', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 1800 // $1800/year = $150/month
      });

      expect(result.monthlyPayment).toBeCloseTo(1948.65, 2); // 1798.65 + 150
      expect(result.monthlyPMI).toBe(150);
    });

    it('should calculate with all additional costs', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 3000,
        insurance: 1200,
        pmi: 1800
      });

      expect(result.monthlyPayment).toBeCloseTo(2298.65, 2); // 1798.65 + 250 + 100 + 150
      expect(result.monthlyTax).toBe(250);
      expect(result.monthlyInsurance).toBe(100);
      expect(result.monthlyPMI).toBe(150);
    });
  });

  describe('Different Loan Terms', () => {
    it('should calculate 15-year mortgage', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 180,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      expect(result.monthlyPayment).toBeCloseTo(2531.57, 2);
      expect(result.totalPayment).toBeCloseTo(455683, 0);
      expect(result.totalInterest).toBeCloseTo(155683, 0);
    });

    it('should calculate 30-year mortgage', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      expect(result.monthlyPayment).toBeCloseTo(1798.65, 2);
      expect(result.totalPayment).toBeCloseTo(647514, -1);
      expect(result.totalInterest).toBeCloseTo(347514, -1);
    });
  });

  describe('Different Interest Rates', () => {
    it('should calculate with 4% interest rate', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.04,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      expect(result.monthlyPayment).toBeCloseTo(1432.25, 2);
      expect(result.totalInterest).toBeCloseTo(215610, -1);
    });

    it('should calculate with 8% interest rate', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.08,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      expect(result.monthlyPayment).toBeCloseTo(2201.29, 2);
      expect(result.totalInterest).toBeCloseTo(492464, -1);
    });
  });

  describe('Amortization Schedule', () => {
    it('should generate amortization schedule', () => {
      const result = computeMortgage({
        principal: 100000,
        apr: 0.05,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      expect(result.schedule).toBeDefined();
      expect(result.schedule.length).toBeGreaterThan(0);
      
      // Check first payment
      const firstPayment = result.schedule[0];
      expect(firstPayment.paymentNumber).toBe(1);
      expect(firstPayment.payment).toBeCloseTo(536.82, 2);
      expect(firstPayment.principal).toBeCloseTo(120.49, 0);
      expect(firstPayment.interest).toBeCloseTo(416.33, 0);
      expect(firstPayment.remainingBalance).toBeCloseTo(99879.51, 0);
    });

    it('should have correct total in amortization schedule', () => {
      const result = computeMortgage({
        principal: 100000,
        apr: 0.05,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      const totalPrincipal = result.schedule.reduce((sum, payment) => sum + payment.principal, 0);
      const totalInterest = result.schedule.reduce((sum, payment) => sum + payment.interest, 0);

      expect(totalPrincipal).toBeCloseTo(100000, 0);
      expect(totalInterest).toBeCloseTo(result.totalInterest, 0);
    });
  });

  describe('Edge Cases', () => {
    it('should handle zero principal', () => {
      expect(() => computeMortgage({
        principal: 0,
        apr: 0.06,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      })).toThrow('Principal must be positive');
    });

    it('should handle negative principal', () => {
      expect(() => computeMortgage({
        principal: -100000,
        apr: 0.06,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      })).toThrow('Principal must be positive');
    });

    it('should handle zero interest rate', () => {
      expect(() => computeMortgage({
        principal: 300000,
        apr: 0,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      })).toThrow('APR must be positive');
    });

    it('should handle negative interest rate', () => {
      expect(() => computeMortgage({
        principal: 300000,
        apr: -0.06,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      })).toThrow('APR must be positive');
    });

    it('should handle zero term', () => {
      expect(() => computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 0,
        tax: 0,
        insurance: 0,
        pmi: 0
      })).toThrow('Term must be positive');
    });

    it('should handle negative term', () => {
      expect(() => computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: -360,
        tax: 0,
        insurance: 0,
        pmi: 0
      })).toThrow('Term must be positive');
    });
  });

  describe('Payment Breakdown', () => {
    it('should provide correct payment breakdown', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 3000,
        insurance: 1200,
        pmi: 1800
      });

      expect(result.monthlyPrincipalAndInterest).toBeCloseTo(1798.65, 2);
      expect(result.monthlyTax).toBe(250);
      expect(result.monthlyInsurance).toBe(100);
      expect(result.monthlyPMI).toBe(150);
      expect(result.monthlyPayment).toBeCloseTo(2298.65, 2);
    });

    it('should calculate total monthly costs correctly', () => {
      const result = computeMortgage({
        principal: 300000,
        apr: 0.06,
        termMonths: 360,
        tax: 3000,
        insurance: 1200,
        pmi: 1800
      });

      const expectedTotal = 1798.65 + 250 + 100 + 150;
      expect(result.monthlyPayment).toBeCloseTo(expectedTotal, 2);
    });
  });

  describe('Interest Calculations', () => {
    it('should calculate total interest correctly', () => {
      const result = computeMortgage({
        principal: 100000,
        apr: 0.05,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      const calculatedTotalInterest = result.schedule.reduce((sum, payment) => sum + payment.interest, 0);
      expect(calculatedTotalInterest).toBeCloseTo(result.totalInterest, 0);
    });

    it('should calculate total payment correctly', () => {
      const result = computeMortgage({
        principal: 100000,
        apr: 0.05,
        termMonths: 360,
        tax: 0,
        insurance: 0,
        pmi: 0
      });

      const calculatedTotalPayment = result.schedule.reduce((sum, payment) => sum + payment.payment, 0);
      expect(calculatedTotalPayment).toBeCloseTo(result.totalPayment, 0);
    });
  });
});
