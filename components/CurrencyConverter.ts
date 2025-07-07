// Define exchange rates with USD as base

import { exchangeRates } from './exchangeRates';

// Function to convert USD to selected currency
export const convertFromUSD = (
  amountUSD: number,
  targetCurrency: keyof typeof exchangeRates[0]['rates']
) => {
  const rate = exchangeRates[0].rates;

  if (!rate) {

    console.error(`Currency '${targetCurrency}' not supported.`);
    return Number(amountUSD);
  }

  const convertedAmount = Number(amountUSD) * Number(rate[targetCurrency]);
  return Number(convertedAmount.toFixed(2)); // Return as number with 2 decimal places
}

// Function to convert selected currency to USD
export const convertToUSD = (
  amount: number,
  targetCurrency: keyof typeof exchangeRates[0]['rates']
) => {
  const rate = exchangeRates[0].rates;
  console.log(rate[targetCurrency])
  if (!rate) {
    console.error(`Currency '${targetCurrency}' not supported.`);
    return Number(amount);
  }

  const convertedAmount = Number(amount) / Number(rate[targetCurrency]);
  return Number(convertedAmount.toFixed(2)); // Return as number with 2 decimal places
}



