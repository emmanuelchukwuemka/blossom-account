// redux/slices/counterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BloomzonReelsAppState {
  
}

const initialState: BloomzonReelsAppState = {

};

const BloomzonReelsSlice= createSlice({
  name: 'counter',
  initialState,
  reducers: {
    
  },
});

export const { } = BloomzonReelsSlice.actions;
export default BloomzonReelsSlice.reducer;
