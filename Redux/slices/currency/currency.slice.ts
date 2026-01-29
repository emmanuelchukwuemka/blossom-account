// features/currency/currencySlice.js
import { createSlice } from "@reduxjs/toolkit";

// Initial state - could load from localStorage or use default
const initialState = {
  selectedCurrency: {
    id: 238,
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    decimal_places: 2,
    status: 1,
  },
  loading: false, // For any async operations related to currency preference
  error: null,
};

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    // Synchronous action to set user's currency preference
    setCurrency: (state, action) => {
      state.selectedCurrency = action.payload;
    },

    // Clear currency selection (fallback to default)
    clearCurrency: (state) => {
      state.selectedCurrency = initialState.selectedCurrency;
    },
  },
});

export const { setCurrency, clearCurrency } = currencySlice.actions;

export default currencySlice.reducer;
