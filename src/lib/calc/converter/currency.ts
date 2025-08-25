import { CurrencyInput, CurrencyOutput } from '../schemas';

export function computeCurrency(input: CurrencyInput): CurrencyOutput {
  const { amount, fromCurrency, toCurrency } = input;

  if (amount <= 0) {
    throw new Error('Amount must be positive');
  }

  // Simple exchange rates (in real applications, these would be fetched from an API)
  const exchangeRates: Record<string, number> = {
    'USD': 1.0,
    'EUR': 0.85,
    'GBP': 0.73,
    'JPY': 110.0,
    'CAD': 1.25,
    'AUD': 1.35,
    'CHF': 0.92,
    'CNY': 6.45,
    'INR': 74.0,
    'BRL': 5.25
  };

  if (!exchangeRates[fromCurrency]) {
    throw new Error(`Unsupported currency: ${fromCurrency}`);
  }

  if (!exchangeRates[toCurrency]) {
    throw new Error(`Unsupported currency: ${toCurrency}`);
  }

  // Convert to USD first, then to target currency
  const usdAmount = amount / exchangeRates[fromCurrency];
  const convertedAmount = usdAmount * exchangeRates[toCurrency];
  const exchangeRate = exchangeRates[toCurrency] / exchangeRates[fromCurrency];

  return {
    originalAmount: amount,
    convertedAmount: Math.round(convertedAmount * 100) / 100,
    fromCurrency,
    toCurrency,
    exchangeRate: Math.round(exchangeRate * 10000) / 10000
  };
}
