import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  SFL_Products: [],
  SFL_Total:0,
  Qty:[0],
  exist:2,
  ProductQuantity:0,
}

const SFLReducer = createSlice({
  name: 'SaveForLater',
  initialState,
  reducers: {
    addToSFL: (state,action) => {     
      state.SFL_Products.map((data)=> data.id === action.payload.id ? state.exist = 1:0)
     if(state.exist === 1){
       state.exist = 2;
      }else {
       state.SFL_Products = [...state.SFL_Products,action.payload];
     } 
   },
    removeFromSFL: (state,action) => {
      state.SFL_Products= state.SFL_Products.filter((item)=>item.id!==action.payload.id)
    }
  },
})

// Action creators are generated for each case reducer function
export const { addToSFL,removeFromSFL} = SFLReducer.actions

export default SFLReducer.reducer