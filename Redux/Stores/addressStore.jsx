import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  address: [],
  sID:1
}

const addressReducer = createSlice({
  name: 'addressStore',
  initialState,
  reducers: {
    addToAddress: (state,action) => {
        state.address = [...state.address,action.payload];
    },
  },
})

// Action creators are generated for each case reducer function
export const {  addToAddress  } = addressReducer.actions

export default addressReducer.reducer