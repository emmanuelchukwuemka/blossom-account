// redux/slices/counterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BloomzonLiveAppState {
  
}

const initialState: BloomzonLiveAppState = {

};

const BloomzonLiveSlice= createSlice({
  name: 'counter',
  initialState,
  reducers: {
    
  },
});

export const { } = BloomzonLiveSlice.actions;
export default BloomzonLiveSlice.reducer;
