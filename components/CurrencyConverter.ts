import { useSelector } from "react-redux";

// Function to convert from product's currency to user's selected currency
export const convertFromProductCurrency = (
  amount: number,
  productCurrency: string,
  targetCurrency: string
) => {
  const exchangeRates = useSelector(
    (state: any) => state.appState.exchangeRates
  );

  // If same currency, no conversion needed
  if (productCurrency === targetCurrency) {
    return Number(amount);
  }

  // Find exchange rate from product currency to target currency
  const rateObj = exchangeRates.find(
    (r: any) =>
      r.base.code === productCurrency && r.target.code === targetCurrency
  );

  if (!rateObj) {
    console.warn(
      `Exchange rate from '${productCurrency}' to '${targetCurrency}' not found.`
    );
    return Number(amount);
  }

  const convertedAmount = rateObj.rate * amount;
  return Number(convertedAmount.toFixed(2));
};

// Function to convert to product's currency from user's currency
export const convertToProductCurrency = (
  amount: number,
  fromCurrency: string,
  productCurrency: string
) => {
  const exchangeRates = useSelector(
    (state: any) => state.appState.exchangeRates
  );

  // If same currency, no conversion needed
  if (fromCurrency === productCurrency) {
    return Number(amount);
  }

  // Find exchange rate from user currency to product currency
  const rateObj = exchangeRates.find(
    (r: any) =>
      r.base.code === fromCurrency && r.target.code === productCurrency
  );

  if (!rateObj) {
    console.warn(
      `Exchange rate from '${fromCurrency}' to '${productCurrency}' not found.`
    );
    return Number(amount);
  }

  const convertedAmount = rateObj.rate * amount;
  return Number(convertedAmount.toFixed(2));
};

// Keep the old functions for backward compatibility
export const convertFromUSD = (amountUSD: number, targetCurrency: string) => {
  return convertFromProductCurrency(amountUSD, "USD", targetCurrency);
};

export const convertToUSD = (amount: number, fromCurrency: string) => {
  return convertToProductCurrency(amount, fromCurrency, "USD");
};
