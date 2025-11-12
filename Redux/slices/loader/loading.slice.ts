import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LoadingState {
  loadingStates: Record<string, boolean>;
  errorStates: Record<string, string | null>;
}

const initialState: LoadingState = {
  loadingStates: {},
  errorStates: {},
};

const loadingSlice = createSlice({
  name: "loading",
  initialState,
  reducers: {
    setLoading: (
      state,
      action: PayloadAction<{ key: string; value: boolean } | [string, boolean]>
    ) => {
      let key: string;
      let value: boolean;

      if (Array.isArray(action.payload)) {
        // Handle [key, value] syntax
        [key, value] = action.payload;
      } else {
        // Handle { key, value } syntax (backward compatible)
        ({ key, value } = action.payload);
      }

      state.loadingStates[key] = value;

      // Clear error when loading starts
      if (value) {
        state.errorStates[key] = null;
      }
    },
    setError: (
      state,
      action: PayloadAction<
        { key: string; value: string | null } | [string, string | null]
      >
    ) => {
      let key: string;
      let value: string | null;

      if (Array.isArray(action.payload)) {
        [key, value] = action.payload;
      } else {
        ({ key, value } = action.payload);
      }

      state.errorStates[key] = value;
    },
    clearError: (state, action: PayloadAction<string>) => {
      state.errorStates[action.payload] = null;
    },
  },
});

export const { setLoading, setError, clearError } = loadingSlice.actions;
export default loadingSlice.reducer;
