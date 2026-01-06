/**
 * Format number to USD currency
 * @param {number} amount - The amount to format
 * @returns {string} - Formatted dollar amount
 */
export const formatToDollars = (amount:number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };
  
  /**
   * Format number to Nigerian Naira currency
   * @param {number} amount - The amount to format
   * @returns {string} - Formatted naira amount
   */
  export const formatToNaira = (amount:number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(amount);
  };
