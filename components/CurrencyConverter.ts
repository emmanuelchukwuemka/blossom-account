// Define exchange rates with USD as base

import { useSelector} from 'react-redux';

// Function to convert USD to selected currency
export const convertFromUSD = (amountUSD: number,targetCurrency: string) => {

  const exchangeRates = useSelector((state:any) => state.appState.exchangeRates);

    const rateObj = exchangeRates.find(
      (r:any) => r.base.code === "USD" && r.target.code === targetCurrency
    );
    if (!rateObj) {
      alert(`Currency '${targetCurrency}' not supported.`);
      return Number(amountUSD);
    }

  const convertedAmount = rateObj.rate * amountUSD;
  return Number(convertedAmount.toFixed(2)); // Return as number with 2 decimal places
}

// Function to convert selected currency to USD
export const convertToUSD = (
  amount: number,targetCurrency:any) => {
 
  return 100; // Return as number with 2 decimal places
}



