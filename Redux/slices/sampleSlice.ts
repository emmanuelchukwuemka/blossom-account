// src/store/sampleSlice.ts
import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface SampleData {
  id: string;
  name: string;
  created: string;
}

export interface SampleSliceData {
  sampleData: SampleData;
}

const initialState: SampleSliceData = {
  sampleData: {
    id: "",
    name: "",
    created: "",
  }
};

export const sampleSlice = createSlice({
  name: 'sampleSlice',
  initialState,
  reducers: {
    setSampleData: (state, action: PayloadAction<SampleData>) => {
      state.sampleData = action.payload;
    },
    resetSampleDataState: () => initialState,
  },
});

export const {
  setSampleData,
  resetSampleDataState,
} = sampleSlice.actions;

export default sampleSlice.reducer;